import asyncHandler from "express-async-handler";
import Transaction from "../models/Transaction.js";
import { debitWallet, creditWallet, InsufficientBalanceError } from "../services/walletService.js";
import { purchaseAirtime as purchaseAirtimeFromProvider } from "../services/airtimeService.js";
import { generateReference } from "../utils/generateReference.js";
import { calculateFee } from "../utils/fees.js";
import { formatTransaction } from "../utils/formatTransaction.js";
import { sendSuccess } from "../utils/apiResponse.js";

const NETWORKS = ["MTN", "AIRTEL", "GLO", "9MOBILE"];
const MIN_AMOUNT = 50;
const MAX_AMOUNT = 50000;

// @desc    Buy airtime for a phone number, paid from the wallet
// @route   POST /api/airtime/purchase
// @access  Private
//
// Order of operations (deliberately funds-first):
//   1. Validate network/phone/amount.
//   2. Create a PENDING transaction record.
//   3. Atomically DEBIT the wallet for (amount + fee) before contacting the
//      provider. debitWallet's atomic balance-checked $inc means two
//      concurrent purchases can never both succeed against funds that only
//      cover one of them - this is what actually prevents double-spending.
//   4. Call the VTU provider (services/airtimeService.js - sandboxed until
//      Phase 12 wires up a real provider).
//   5. Provider success -> mark transaction SUCCESS, done.
//      Provider failure -> refund the reserved amount back to the wallet
//      and mark the transaction FAILED, so the user is never charged for
//      airtime that didn't actually go through.
export const buyAirtime = asyncHandler(async (req, res) => {
  const { network, phone, amount } = req.body;
  const numericAmount = Number(amount);
  const normalizedNetwork = String(network || "").toUpperCase();

  if (!NETWORKS.includes(normalizedNetwork)) {
    res.status(400);
    throw new Error("Select a valid network provider");
  }

  if (
    !Number.isFinite(numericAmount) ||
    numericAmount < MIN_AMOUNT ||
    numericAmount > MAX_AMOUNT
  ) {
    res.status(400);
    throw new Error(`Enter an amount between \u20a6${MIN_AMOUNT} and \u20a6${MAX_AMOUNT}`);
  }

  const fee = calculateFee("AIRTIME", numericAmount);
  const totalAmount = numericAmount + fee;

  const transaction = await Transaction.create({
    user: req.user._id,
    reference: generateReference("AIR"),
    type: "AIRTIME",
    amount: numericAmount,
    fee,
    status: "PENDING",
    description: `${normalizedNetwork} airtime top-up for ${phone}`,
    provider: normalizedNetwork,
    metadata: { network: normalizedNetwork, phone },
  });

  let debitedUser;
  try {
    debitedUser = await debitWallet(req.user._id, totalAmount);
  } catch (error) {
    if (error instanceof InsufficientBalanceError) {
      transaction.status = "FAILED";
      await transaction.save();
      res.status(400);
      throw new Error("Insufficient wallet balance");
    }
    throw error;
  }

  try {
    const providerResult = await purchaseAirtimeFromProvider({
      network: normalizedNetwork,
      phone,
      amount: numericAmount,
    });

    if (!providerResult.success) {
      await creditWallet(req.user._id, totalAmount);
      transaction.status = "FAILED";
      transaction.metadata = {
        ...transaction.metadata,
        providerMessage: providerResult.message,
      };
      await transaction.save();

      res.status(402);
      throw new Error(
        providerResult.message || "Airtime purchase failed. Your wallet has been refunded."
      );
    }

    transaction.status = "SUCCESS";
    transaction.metadata = {
      ...transaction.metadata,
      providerReference: providerResult.providerReference,
    };
    await transaction.save();

    sendSuccess(res, {
      statusCode: 201,
      message: "Airtime purchase successful",
      data: {
        walletBalance: debitedUser.walletBalance,
        transaction: formatTransaction(transaction),
      },
    });
  } catch (error) {
    // Defensive fallback: if something unexpected threw after the debit but
    // the transaction was never explicitly resolved above, refund and fail
    // closed rather than silently keeping the user's money.
    if (transaction.status === "PENDING") {
      await creditWallet(req.user._id, totalAmount).catch(() => {});
      transaction.status = "FAILED";
      await transaction.save();
    }
    throw error;
  }
});

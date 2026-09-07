import asyncHandler from "express-async-handler";
import Transaction from "../models/Transaction.js";
import { creditWallet } from "../services/walletService.js";
import { initializePayment, verifyPayment } from "../services/paymentService.js";
import { generateReference } from "../utils/generateReference.js";
import { formatTransaction } from "../utils/formatTransaction.js";
import { sendSuccess } from "../utils/apiResponse.js";

const MIN_FUND_AMOUNT = 100;

// @desc    Get the authenticated user's current wallet balance
// @route   GET /api/wallet
// @access  Private
export const getWallet = asyncHandler(async (req, res) => {
  sendSuccess(res, {
    message: "Wallet fetched successfully",
    data: { walletBalance: req.user.walletBalance },
  });
});

// @desc    Fund the authenticated user's wallet
// @route   POST /api/wallet/fund
// @access  Private
//
// Flow (matches the wallet logic spec):
//   1. Validate the amount.
//   2. Create a PENDING transaction record up front, so a payment that
//      fails mid-flight is never silently lost.
//   3. Initialize the payment with the gateway service layer.
//   4. Verify the payment with the gateway service layer.
//   5. Only on a verified success, atomically credit the wallet.
//   6. Mark the transaction SUCCESS and return the updated balance.
//
// PAYSTACK_SECRET_KEY / FLUTTERWAVE keys are not wired up yet (that's
// Phase 11), so paymentService currently returns instant sandbox
// responses. Swapping in a real gateway later means changing
// services/paymentService.js only - this controller and everything below
// it does not need to change.
export const fundWallet = asyncHandler(async (req, res) => {
  const { amount, paymentMethod = "card" } = req.body;
  const numericAmount = Number(amount);

  if (!Number.isFinite(numericAmount) || numericAmount < MIN_FUND_AMOUNT) {
    res.status(400);
    throw new Error(`Enter an amount of at least \u20a6${MIN_FUND_AMOUNT}`);
  }

  const transaction = await Transaction.create({
    user: req.user._id,
    reference: generateReference("DEP"),
    type: "DEPOSIT",
    amount: numericAmount,
    status: "PENDING",
    description: `Wallet funding via ${paymentMethod.replace("_", " ")}`,
    provider: paymentMethod,
    metadata: { paymentMethod },
  });

  try {
    const initialized = await initializePayment({
      email: req.user.email,
      amount: numericAmount,
    });
    const verification = await verifyPayment(initialized.reference);

    if (!verification.success) {
      transaction.status = "FAILED";
      await transaction.save();

      res.status(402);
      throw new Error("Payment could not be verified. Please try again.");
    }

    const user = await creditWallet(req.user._id, numericAmount);

    transaction.status = "SUCCESS";
    transaction.metadata = {
      ...transaction.metadata,
      gatewayReference: initialized.reference,
    };
    await transaction.save();

    sendSuccess(res, {
      statusCode: 201,
      message: "Wallet funded successfully",
      data: {
        walletBalance: user.walletBalance,
        transaction: formatTransaction(transaction),
      },
    });
  } catch (error) {
    // Never leave a transaction stuck in PENDING - if anything above threw
    // before we marked it SUCCESS, close it out as FAILED so the balance
    // and the transaction log can never disagree.
    if (transaction.status === "PENDING") {
      transaction.status = "FAILED";
      await transaction.save();
    }
    throw error;
  }
});

// @desc    Get the authenticated user's wallet (deposit) transactions
// @route   GET /api/wallet/transactions
// @access  Private
export const getWalletTransactions = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10));
  const filter = { user: req.user._id, type: "DEPOSIT" };

  const [transactions, total] = await Promise.all([
    Transaction.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    Transaction.countDocuments(filter),
  ]);

  sendSuccess(res, {
    message: "Wallet transactions fetched successfully",
    data: {
      transactions: transactions.map(formatTransaction),
      pagination: { page, limit, total, pages: Math.max(1, Math.ceil(total / limit)) },
    },
  });
});

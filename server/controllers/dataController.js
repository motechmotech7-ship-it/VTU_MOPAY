import asyncHandler from "express-async-handler";
import DataPlan from "../models/DataPlan.js";
import Transaction from "../models/Transaction.js";
import { debitWallet, creditWallet, InsufficientBalanceError } from "../services/walletService.js";
import { purchaseData as purchaseDataFromProvider } from "../services/dataService.js";
import { generateReference } from "../utils/generateReference.js";
import { formatTransaction } from "../utils/formatTransaction.js";
import { sendSuccess } from "../utils/apiResponse.js";
import { seedDataPlansIfEmpty } from "../utils/dataPlansSeed.js";

const NETWORKS = ["MTN", "AIRTEL", "GLO", "9MOBILE"];

function formatPlan(plan) {
  return {
    id: plan._id.toString(),
    network: plan.network,
    name: plan.name,
    amount: plan.amount,
    validity: plan.validity,
  };
}

// @desc    Get active data plans, optionally filtered by network
// @route   GET /api/data/plans
// @access  Private
export const getDataPlans = asyncHandler(async (req, res) => {
  // Convenience fallback for a fresh database - see utils/dataPlansSeed.js.
  await seedDataPlansIfEmpty(DataPlan);

  const { network } = req.query;
  const filter = { active: true };
  if (network) filter.network = String(network).toUpperCase();

  const plans = await DataPlan.find(filter).sort({ network: 1, amount: 1 });

  sendSuccess(res, {
    message: "Data plans fetched successfully",
    data: { plans: plans.map(formatPlan) },
  });
});

// @desc    Buy a data bundle for a phone number, paid from the wallet
// @route   POST /api/data/purchase
// @access  Private
//
// Same funds-first ordering as airtime (see airtimeController.js): the
// wallet is atomically debited for the plan's price before the provider is
// contacted, and refunded if the provider declines. The plan's price is
// always read from the database record, never trusted from the request
// body, so a tampered amount in the client can't under- or over-charge.
export const buyData = asyncHandler(async (req, res) => {
  const { network, phone, planId } = req.body;
  const normalizedNetwork = String(network || "").toUpperCase();

  if (!NETWORKS.includes(normalizedNetwork)) {
    res.status(400);
    throw new Error("Select a valid network provider");
  }

  const plan = await DataPlan.findOne({ _id: planId, active: true });
  if (!plan) {
    res.status(404);
    throw new Error("Selected data plan is unavailable");
  }
  if (plan.network !== normalizedNetwork) {
    res.status(400);
    throw new Error("Data plan does not match the selected network");
  }

  const totalAmount = plan.amount;

  const transaction = await Transaction.create({
    user: req.user._id,
    reference: generateReference("DATA"),
    type: "DATA",
    amount: plan.amount,
    fee: 0,
    status: "PENDING",
    description: `${normalizedNetwork} ${plan.name} data bundle for ${phone}`,
    provider: normalizedNetwork,
    metadata: {
      network: normalizedNetwork,
      phone,
      planId: plan._id.toString(),
      planName: plan.name,
    },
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
    const providerResult = await purchaseDataFromProvider({
      network: normalizedNetwork,
      phone,
      plan,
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
        providerResult.message || "Data purchase failed. Your wallet has been refunded."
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
      message: "Data purchase successful",
      data: {
        walletBalance: debitedUser.walletBalance,
        transaction: formatTransaction(transaction),
      },
    });
  } catch (error) {
    if (transaction.status === "PENDING") {
      await creditWallet(req.user._id, totalAmount).catch(() => {});
      transaction.status = "FAILED";
      await transaction.save();
    }
    throw error;
  }
});

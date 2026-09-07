import asyncHandler from "express-async-handler";
import mongoose from "mongoose";
import Transaction from "../models/Transaction.js";
import { formatTransaction } from "../utils/formatTransaction.js";
import { sendSuccess } from "../utils/apiResponse.js";

const TYPES = ["DEPOSIT", "AIRTIME", "DATA"];
const STATUSES = ["PENDING", "SUCCESS", "FAILED"];

// @desc    List the authenticated user's transactions
// @route   GET /api/transactions
// @access  Private
//
// Supports the Transaction History page's search + filter + pagination:
//   ?page=1&limit=10&type=AIRTIME&status=SUCCESS&search=2348012345678
//
// `search` matches against reference, description, and provider so a user
// can look a transaction up by reference number, phone number, or
// network/payment-method name without needing to know which field it's in.
export const getTransactions = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10));

  const filter = { user: req.user._id };

  const type = String(req.query.type || "").toUpperCase();
  if (TYPES.includes(type)) {
    filter.type = type;
  }

  const status = String(req.query.status || "").toUpperCase();
  if (STATUSES.includes(status)) {
    filter.status = status;
  }

  const search = String(req.query.search || "").trim();
  if (search) {
    const pattern = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    filter.$or = [{ reference: pattern }, { description: pattern }, { provider: pattern }];
  }

  const [transactions, total] = await Promise.all([
    Transaction.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    Transaction.countDocuments(filter),
  ]);

  sendSuccess(res, {
    message: "Transactions fetched successfully",
    data: {
      transactions: transactions.map(formatTransaction),
      pagination: { page, limit, total, pages: Math.max(1, Math.ceil(total / limit)) },
    },
  });
});

// @desc    Get a single transaction belonging to the authenticated user
// @route   GET /api/transactions/:id
// @access  Private
export const getTransactionById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(404);
    throw new Error("Transaction not found");
  }

  const transaction = await Transaction.findOne({ _id: id, user: req.user._id });

  if (!transaction) {
    res.status(404);
    throw new Error("Transaction not found");
  }

  sendSuccess(res, {
    message: "Transaction fetched successfully",
    data: { transaction: formatTransaction(transaction) },
  });
});

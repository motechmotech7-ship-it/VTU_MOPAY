import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    reference: {
      type: String,
      required: true,
      unique: true,
    },
    type: {
      type: String,
      enum: ["DEPOSIT", "AIRTIME", "DATA"],
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    fee: {
      type: Number,
      default: 0,
      min: 0,
    },
    status: {
      type: String,
      enum: ["PENDING", "SUCCESS", "FAILED"],
      default: "PENDING",
    },
    description: {
      type: String,
      trim: true,
    },
    provider: {
      type: String, // e.g. "paystack", "mtn-vtu-sandbox"
      trim: true,
    },
    metadata: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  { timestamps: true }
);

transactionSchema.index({ user: 1, createdAt: -1 });
// Supports the Transaction History page's type/status filters (Phase 7)
// without falling back to a full collection scan for a given user.
transactionSchema.index({ user: 1, type: 1, createdAt: -1 });
transactionSchema.index({ user: 1, status: 1, createdAt: -1 });

export default mongoose.model("Transaction", transactionSchema);

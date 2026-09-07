import mongoose from "mongoose";

const dataPlanSchema = new mongoose.Schema(
  {
    network: {
      type: String,
      enum: ["MTN", "AIRTEL", "GLO", "9MOBILE"],
      required: true,
    },
    name: {
      type: String, // e.g. "1GB - 30 Days"
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    validity: {
      type: String, // e.g. "30 days"
      required: true,
    },
    providerCode: {
      type: String, // code used to identify this plan with the VTU provider
      required: true,
      unique: true,
    },
    active: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

dataPlanSchema.index({ network: 1, active: 1 });

export default mongoose.model("DataPlan", dataPlanSchema);

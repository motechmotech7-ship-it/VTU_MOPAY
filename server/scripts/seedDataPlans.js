import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import DataPlan from "../models/DataPlan.js";
import { DEFAULT_DATA_PLANS } from "../utils/dataPlansSeed.js";

// Run with: npm run seed:plans
// Upserts by providerCode so re-running this is always safe - existing
// plans get their amount/validity refreshed, nothing is duplicated.
async function run() {
  await connectDB();

  for (const plan of DEFAULT_DATA_PLANS) {
    await DataPlan.findOneAndUpdate({ providerCode: plan.providerCode }, plan, {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    });
  }

  console.log(`[seed] Upserted ${DEFAULT_DATA_PLANS.length} data plans`);
  await mongoose.disconnect();
  process.exit(0);
}

run().catch((err) => {
  console.error("[seed] Failed:", err);
  process.exit(1);
});

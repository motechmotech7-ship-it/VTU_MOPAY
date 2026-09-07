// Default data plan catalog. This only exists so the app has realistic
// data to show out of the box - once a real VTU provider is integrated
// (Phase 12), these should be replaced/synced with that provider's actual
// plan list and provider codes via the admin/seed tooling, not hardcoded
// in the frontend.
export const DEFAULT_DATA_PLANS = [
  { network: "MTN", name: "500MB - 30 Days", amount: 350, validity: "30 days", providerCode: "MTN-500MB-30D" },
  { network: "MTN", name: "1GB - 30 Days", amount: 550, validity: "30 days", providerCode: "MTN-1GB-30D" },
  { network: "MTN", name: "2GB - 30 Days", amount: 1100, validity: "30 days", providerCode: "MTN-2GB-30D" },
  { network: "MTN", name: "5GB - 30 Days", amount: 2500, validity: "30 days", providerCode: "MTN-5GB-30D" },
  { network: "MTN", name: "10GB - 30 Days", amount: 4500, validity: "30 days", providerCode: "MTN-10GB-30D" },

  { network: "AIRTEL", name: "500MB - 30 Days", amount: 340, validity: "30 days", providerCode: "AIRTEL-500MB-30D" },
  { network: "AIRTEL", name: "1GB - 30 Days", amount: 500, validity: "30 days", providerCode: "AIRTEL-1GB-30D" },
  { network: "AIRTEL", name: "2GB - 30 Days", amount: 1000, validity: "30 days", providerCode: "AIRTEL-2GB-30D" },
  { network: "AIRTEL", name: "5GB - 30 Days", amount: 2400, validity: "30 days", providerCode: "AIRTEL-5GB-30D" },
  { network: "AIRTEL", name: "10GB - 30 Days", amount: 4300, validity: "30 days", providerCode: "AIRTEL-10GB-30D" },

  { network: "GLO", name: "1GB - 30 Days", amount: 500, validity: "30 days", providerCode: "GLO-1GB-30D" },
  { network: "GLO", name: "2GB - 30 Days", amount: 1000, validity: "30 days", providerCode: "GLO-2GB-30D" },
  { network: "GLO", name: "5GB - 30 Days", amount: 2500, validity: "30 days", providerCode: "GLO-5GB-30D" },
  { network: "GLO", name: "10GB - 30 Days", amount: 4000, validity: "30 days", providerCode: "GLO-10GB-30D" },

  { network: "9MOBILE", name: "1GB - 30 Days", amount: 500, validity: "30 days", providerCode: "9MOBILE-1GB-30D" },
  { network: "9MOBILE", name: "2GB - 30 Days", amount: 1000, validity: "30 days", providerCode: "9MOBILE-2GB-30D" },
  { network: "9MOBILE", name: "5GB - 30 Days", amount: 2500, validity: "30 days", providerCode: "9MOBILE-5GB-30D" },
  { network: "9MOBILE", name: "10GB - 30 Days", amount: 4500, validity: "30 days", providerCode: "9MOBILE-10GB-30D" },
];

// Seeds the default catalog only if the DataPlan collection is completely
// empty. This is a convenience fallback so `GET /api/data/plans` never
// returns an empty list on a fresh database without extra setup steps -
// for real deployments, prefer running the explicit seed script instead
// (see scripts/seedDataPlans.js), which upserts rather than skip-if-any.
export async function seedDataPlansIfEmpty(DataPlan) {
  const count = await DataPlan.estimatedDocumentCount();
  if (count > 0) return false;
  await DataPlan.insertMany(DEFAULT_DATA_PLANS);
  return true;
}

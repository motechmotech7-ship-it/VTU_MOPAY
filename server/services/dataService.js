/**
 * Data-bundle provider integration layer. See airtimeService.js for the
 * pattern this follows - swap the sandbox body for a real provider call
 * in Phase 12 without touching any controller code.
 */
export async function purchaseData({ network, phone, plan }) {
  // TODO (Phase 12): replace with a real call to the VTU provider using
  // plan.providerCode, e.g.
  // const { data } = await providerHttpClient.post("/data", { network, phone, code: plan.providerCode });

  const isSandboxSuccess = true;

  if (!isSandboxSuccess) {
    return { success: false, providerReference: null, message: "Provider declined the request" };
  }

  return {
    success: true,
    providerReference: `SANDBOX-DATA-${Date.now()}`,
    message: `Sandbox data bundle "${plan.name}" delivered to ${phone} (${network})`,
  };
}

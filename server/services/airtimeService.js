/**
 * Airtime provider integration layer.
 *
 * This isolates all communication with the external VTU airtime provider
 * from the controllers. Right now it returns a mocked sandbox response so
 * the rest of the app can be built and tested end-to-end. Swap the body of
 * `purchaseAirtime` for a real HTTP call once a provider (e.g. VTpass,
 * Reloadly, etc.) is selected — the function signature should stay the same
 * so no controller code needs to change.
 */
export async function purchaseAirtime({ network, phone, amount }) {
  // TODO (Phase 12): replace with a real call to the VTU provider, e.g.
  // const { data } = await providerHttpClient.post("/airtime", { network, phone, amount });

  const isSandboxSuccess = true; // flip to simulate provider failure while testing

  if (!isSandboxSuccess) {
    return { success: false, providerReference: null, message: "Provider declined the request" };
  }

  return {
    success: true,
    providerReference: `SANDBOX-AIRTIME-${Date.now()}`,
    message: `Sandbox airtime top-up of ₦${amount} to ${phone} (${network}) accepted`,
  };
}

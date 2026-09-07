/**
 * Payment gateway integration layer (Paystack/Flutterwave, etc.).
 * The controller never talks to the gateway directly - it only calls these
 * two functions, so the real gateway can be dropped in during Phase 11
 * without changing wallet logic elsewhere.
 */
export async function initializePayment({ email, amount }) {
  // TODO (Phase 11): call the real gateway's "initialize transaction" endpoint
  // and return the authorization_url it gives you so the frontend can redirect.
  const reference = `SANDBOX-PAY-${Date.now()}`;
  return {
    authorizationUrl: `https://sandbox.local/pay/${reference}`,
    reference,
    amount,
    email,
  };
}

export async function verifyPayment(reference) {
  // TODO (Phase 11): call the real gateway's "verify transaction" endpoint
  // and only credit the wallet if it reports a genuine success.
  return {
    success: true,
    reference,
    amountPaid: null, // fill from the gateway's verified response in production
  };
}

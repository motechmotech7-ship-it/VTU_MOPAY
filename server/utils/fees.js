// Centralizes fee logic so every purchase controller (airtime, data, and
// anything added later) prices things the same way. Airtime and data
// currently carry no platform fee - update this when a real VTU
// provider's commission/fee structure is introduced.
export function calculateFee(type, amount) {
  return 0;
}

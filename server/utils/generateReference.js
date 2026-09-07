import { v4 as uuidv4 } from "uuid";

// Produces a human-friendly, unique transaction reference, e.g. "TXN-8F3C1A9B"
export function generateReference(prefix = "TXN") {
  const id = uuidv4().split("-")[0].toUpperCase();
  return `${prefix}-${id}`;
}

export function formatNaira(amount, { withSymbol = true } = {}) {
  const value = Number(amount) || 0;
  const formatted = value.toLocaleString("en-NG", { minimumFractionDigits: 2 });
  return withSymbol ? `\u20a6${formatted}` : formatted;
}

export function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString("en-NG", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

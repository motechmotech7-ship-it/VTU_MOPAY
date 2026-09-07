// Canonical list of supported networks. Keeping this in one place means
// the Data purchase page (Phase 6) can reuse the exact same identifiers,
// labels, and brand colors instead of redefining them.
export const NETWORKS = [
  { id: "MTN", label: "MTN", color: "#FFCC08", textColor: "#111111" },
  { id: "AIRTEL", label: "Airtel", color: "#ED1C24", textColor: "#FFFFFF" },
  { id: "GLO", label: "Glo", color: "#00A651", textColor: "#FFFFFF" },
  { id: "9MOBILE", label: "9mobile", color: "#00A99D", textColor: "#FFFFFF" },
];

export function getNetwork(id) {
  return NETWORKS.find((n) => n.id === id);
}

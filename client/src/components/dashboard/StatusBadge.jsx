const styles = {
  SUCCESS: "bg-primary-50 text-primary-700 border-primary-200",
  PENDING: "bg-gold-50 text-gold-700 border-gold-200",
  FAILED: "bg-red-50 text-red-700 border-red-200",
};

const labels = {
  SUCCESS: "Successful",
  PENDING: "Pending",
  FAILED: "Failed",
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${
        styles[status] || styles.PENDING
      }`}
    >
      {labels[status] || status}
    </span>
  );
}

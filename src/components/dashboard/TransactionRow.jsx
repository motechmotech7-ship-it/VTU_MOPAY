import { Link } from "react-router-dom";
import { Smartphone, Wifi, Wallet as WalletIcon } from "lucide-react";
import StatusBadge from "./StatusBadge.jsx";
import { formatNaira, formatDate } from "../../utils/format.js";

const typeMeta = {
  AIRTIME: { icon: Smartphone, label: "Airtime purchase" },
  DATA: { icon: Wifi, label: "Data purchase" },
  DEPOSIT: { icon: WalletIcon, label: "Wallet deposit" },
};

export default function TransactionRow({ transaction }) {
  const { icon: Icon, label } = typeMeta[transaction.type] || typeMeta.DEPOSIT;
  const isCredit = transaction.type === "DEPOSIT";

  return (
    <Link
      to={`/transactions/${transaction.id}`}
      className="flex items-center justify-between gap-4 py-4 transition hover:bg-slate-50 sm:px-2 sm:rounded-lg"
    >
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-ink-700">
          <Icon size={17} />
        </div>
        <div className="min-w-0">
          <div className="truncate text-sm font-medium text-ink-950">{label}</div>
          <div className="truncate text-xs text-slate-500">
            {transaction.reference} · {formatDate(transaction.date)}
          </div>
        </div>
      </div>

      <div className="shrink-0 text-right">
        <div className={`font-display text-sm font-semibold tabular-nums ${isCredit ? "text-primary-700" : "text-ink-950"}`}>
          {isCredit ? "+" : "-"}
          {formatNaira(transaction.amount)}
        </div>
        <StatusBadgeInline status={transaction.status} />
      </div>
    </Link>
  );
}

// Local import kept lightweight to avoid a circular-looking extra file for
// such a small usage — re-exports the shared StatusBadge component.
function StatusBadgeInline({ status }) {
  return (
    <div className="mt-1 flex justify-end">
      <StatusBadge status={status} />
    </div>
  );
}

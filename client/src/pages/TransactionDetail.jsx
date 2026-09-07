import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronLeft, Copy, Receipt, Smartphone, Wifi, Wallet as WalletIcon } from "lucide-react";
import toast from "react-hot-toast";
import { transactionApi } from "../api/transactionApi.js";
import StatusBadge from "../components/dashboard/StatusBadge.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { formatNaira, formatDate } from "../utils/format.js";

const typeMeta = {
  AIRTIME: { icon: Smartphone, label: "Airtime Purchase" },
  DATA: { icon: Wifi, label: "Data Purchase" },
  DEPOSIT: { icon: WalletIcon, label: "Wallet Deposit" },
};

export default function TransactionDetail() {
  const { id } = useParams();
  const [transaction, setTransaction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");

    transactionApi
      .getById(id)
      .then(({ data }) => {
        if (cancelled) return;
        setTransaction(data?.data?.transaction ?? null);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err?.message || "Transaction not found");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  function copyReference() {
    if (!transaction) return;
    navigator.clipboard
      .writeText(transaction.reference)
      .then(() => toast.success("Reference copied"))
      .catch(() => toast.error("Could not copy reference"));
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link
        to="/transactions"
        className="flex items-center gap-1 text-sm font-medium text-ink-700 hover:text-ink-950"
      >
        <ChevronLeft size={16} />
        Back to transactions
      </Link>

      {loading ? (
        <div className="card space-y-5">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 animate-pulse rounded-full bg-slate-100" />
            <div className="space-y-2">
              <div className="h-3 w-32 animate-pulse rounded bg-slate-100" />
              <div className="h-2.5 w-20 animate-pulse rounded bg-slate-100" />
            </div>
          </div>
          <div className="space-y-2.5">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-3 w-full animate-pulse rounded bg-slate-100" />
            ))}
          </div>
        </div>
      ) : error || !transaction ? (
        <div className="card">
          <EmptyState
            icon={Receipt}
            title="Transaction not found"
            body={error || "This transaction doesn't exist or doesn't belong to your account."}
          />
        </div>
      ) : (
        <TransactionCard transaction={transaction} onCopyReference={copyReference} />
      )}
    </div>
  );
}

function TransactionCard({ transaction, onCopyReference }) {
  const { icon: Icon, label } = typeMeta[transaction.type] || typeMeta.DEPOSIT;
  const isCredit = transaction.type === "DEPOSIT";
  const total = transaction.amount + (transaction.fee || 0);
  const metadata = transaction.metadata || {};

  return (
    <div className="card space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-100 text-ink-700">
            <Icon size={20} />
          </div>
          <div>
            <div className="text-sm font-semibold text-ink-950">{label}</div>
            <div className="mt-0.5 text-xs text-slate-500">{formatDate(transaction.date)}</div>
          </div>
        </div>
        <StatusBadge status={transaction.status} />
      </div>

      {/* Amount */}
      <div className="rounded-xl border border-dashed border-slate-300 p-5 text-center">
        <div className="text-xs text-slate-500">
          {isCredit ? "Amount credited" : "Amount debited"}
        </div>
        <div
          className={`mt-1.5 font-display text-3xl font-semibold tabular-nums ${
            isCredit ? "text-primary-700" : "text-ink-950"
          }`}
        >
          {isCredit ? "+" : "-"}
          {formatNaira(total)}
        </div>
      </div>

      <div className="perforated" />

      {/* Details */}
      <dl className="space-y-2.5 text-sm">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-slate-500">Reference</dt>
          <dd className="flex items-center gap-1.5 font-mono text-xs font-medium text-ink-950">
            {transaction.reference}
            <button
              type="button"
              onClick={onCopyReference}
              className="text-slate-400 transition hover:text-ink-700"
              aria-label="Copy reference"
            >
              <Copy size={13} />
            </button>
          </dd>
        </div>

        {transaction.description && (
          <div className="flex justify-between gap-4">
            <dt className="text-slate-500">Description</dt>
            <dd className="text-right font-medium text-ink-950">{transaction.description}</dd>
          </div>
        )}

        {metadata.phone && (
          <div className="flex justify-between gap-4">
            <dt className="text-slate-500">Phone number</dt>
            <dd className="font-medium text-ink-950">{metadata.phone}</dd>
          </div>
        )}

        {(transaction.provider || metadata.network) && (
          <div className="flex justify-between gap-4">
            <dt className="text-slate-500">
              {transaction.type === "DEPOSIT" ? "Payment method" : "Network"}
            </dt>
            <dd className="font-medium text-ink-950">
              {transaction.type === "DEPOSIT"
                ? String(transaction.provider || "").replace("_", " ")
                : metadata.network || transaction.provider}
            </dd>
          </div>
        )}

        {metadata.planName && (
          <div className="flex justify-between gap-4">
            <dt className="text-slate-500">Data plan</dt>
            <dd className="font-medium text-ink-950">{metadata.planName}</dd>
          </div>
        )}

        <div className="flex justify-between gap-4">
          <dt className="text-slate-500">Amount</dt>
          <dd className="font-medium text-ink-950">{formatNaira(transaction.amount)}</dd>
        </div>

        <div className="flex justify-between gap-4">
          <dt className="text-slate-500">Fee</dt>
          <dd className="font-medium text-ink-950">{formatNaira(transaction.fee || 0)}</dd>
        </div>

        <div className="flex justify-between gap-4 border-t border-slate-200 pt-2.5">
          <dt className="font-semibold text-ink-950">Total</dt>
          <dd className="font-display font-semibold text-ink-950">{formatNaira(total)}</dd>
        </div>
      </dl>

      {transaction.status === "FAILED" && (
        <p className="text-xs text-slate-500">
          This transaction failed and any reserved funds have been returned to your wallet.
        </p>
      )}
    </div>
  );
}

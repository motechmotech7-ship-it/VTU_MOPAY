import { useEffect, useMemo, useState } from "react";
import { Search, Receipt, ChevronLeft, ChevronRight, X } from "lucide-react";
import { transactionApi } from "../api/transactionApi.js";
import TransactionRow from "../components/dashboard/TransactionRow.jsx";
import EmptyState from "../components/EmptyState.jsx";

const TYPE_FILTERS = [
  { value: "", label: "All types" },
  { value: "DEPOSIT", label: "Wallet Deposit" },
  { value: "AIRTIME", label: "Airtime Purchase" },
  { value: "DATA", label: "Data Purchase" },
];

const STATUS_FILTERS = [
  { value: "", label: "All statuses" },
  { value: "SUCCESS", label: "Successful" },
  { value: "PENDING", label: "Pending" },
  { value: "FAILED", label: "Failed" },
];

const LIMIT = 10;

export default function Transactions() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);

  const [transactions, setTransactions] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Debounce the search box so we don't fire a request on every keystroke.
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), 350);
    return () => clearTimeout(timer);
  }, [search]);

  // Any filter change should reset back to page 1.
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, type, status]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");

    transactionApi
      .getAll({
        page,
        limit: LIMIT,
        type: type || undefined,
        status: status || undefined,
        search: debouncedSearch || undefined,
      })
      .then(({ data }) => {
        if (cancelled) return;
        setTransactions(data?.data?.transactions ?? []);
        setPagination(data?.data?.pagination ?? { page: 1, pages: 1, total: 0 });
      })
      .catch((err) => {
        if (cancelled) return;
        setTransactions([]);
        setError(err?.message || "Could not load transactions. Please try again.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [page, type, status, debouncedSearch]);

  const hasActiveFilters = useMemo(
    () => Boolean(debouncedSearch || type || status),
    [debouncedSearch, type, status]
  );

  function clearFilters() {
    setSearch("");
    setType("");
    setStatus("");
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="font-display text-xl font-semibold text-ink-950">Transactions</h1>
        <p className="mt-1 text-sm text-slate-500">
          Every wallet deposit, airtime, and data purchase in one place.
        </p>
      </div>

      {/* Filter bar */}
      <div className="card flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <div className="relative flex-1 sm:min-w-[220px]">
          <Search
            size={16}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            placeholder="Search by reference, phone, or provider"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input pl-9"
          />
        </div>

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="input w-full sm:w-auto sm:min-w-[160px]"
        >
          {TYPE_FILTERS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="input w-full sm:w-auto sm:min-w-[150px]"
        >
          {STATUS_FILTERS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="flex items-center gap-1 whitespace-nowrap text-sm font-medium text-ink-700 hover:text-ink-950"
          >
            <X size={14} />
            Clear
          </button>
        )}
      </div>

      {/* Results */}
      <div className="rounded-xl border border-slate-200 bg-white px-4 sm:px-5">
        {loading ? (
          <div className="divide-y divide-slate-100">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-3 py-4">
                <div className="h-10 w-10 animate-pulse rounded-lg bg-slate-100" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 w-1/3 animate-pulse rounded bg-slate-100" />
                  <div className="h-2.5 w-1/4 animate-pulse rounded bg-slate-100" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="py-2">
            <EmptyState icon={Receipt} title="Couldn't load transactions" body={error} />
          </div>
        ) : transactions.length === 0 ? (
          <div className="py-2">
            <EmptyState
              icon={Receipt}
              title={hasActiveFilters ? "No matching transactions" : "No transactions yet"}
              body={
                hasActiveFilters
                  ? "Try adjusting your search or filters."
                  : "Fund your wallet or make a purchase and it will show up here."
              }
            />
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {transactions.map((t) => (
              <TransactionRow key={t.id} transaction={t} />
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      {!loading && !error && transactions.length > 0 && (
        <div className="flex items-center justify-between text-sm text-slate-500">
          <span>
            Page {pagination.page} of {pagination.pages} · {pagination.total} total
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={pagination.page <= 1}
              className="btn-outline px-3 py-1.5 text-xs"
            >
              <ChevronLeft size={14} />
              Previous
            </button>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(pagination.pages, p + 1))}
              disabled={pagination.page >= pagination.pages}
              className="btn-outline px-3 py-1.5 text-xs"
            >
              Next
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

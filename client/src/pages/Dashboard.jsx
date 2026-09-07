import { useEffect, useState } from "react";
import { Smartphone, Wifi, Wallet as WalletIcon, Receipt, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { transactionApi } from "../api/transactionApi.js";
import WalletCard from "../components/dashboard/WalletCard.jsx";
import ServiceCard from "../components/dashboard/ServiceCard.jsx";
import TransactionRow from "../components/dashboard/TransactionRow.jsx";
import EmptyState from "../components/EmptyState.jsx";

const services = [
  { to: "/airtime", icon: Smartphone, label: "Buy airtime", description: "MTN, Airtel, Glo, 9mobile" },
  { to: "/data", icon: Wifi, label: "Buy data", description: "Daily, weekly, monthly plans" },
  { to: "/wallet", icon: WalletIcon, label: "Fund wallet", description: "Bank transfer or card" },
  { to: "/transactions", icon: Receipt, label: "Transactions", description: "Search your history" },
];

export default function Dashboard() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [loadingTransactions, setLoadingTransactions] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadRecentTransactions() {
      try {
        const { data } = await transactionApi.getAll({ limit: 5 });
        // The transactions endpoint is still scaffolded (Phase 7/8), so this
        // defensively falls back to an empty list until it returns real data.
        const list = Array.isArray(data?.data) ? data.data : [];
        if (!cancelled) setTransactions(list);
      } catch (err) {
        if (!cancelled) setTransactions([]);
      } finally {
        if (!cancelled) setLoadingTransactions(false);
      }
    }

    loadRecentTransactions();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <h1 className="font-display text-xl font-semibold text-ink-950">
          Welcome back, {user?.fullName?.split(" ")[0] || "there"}
        </h1>
        <p className="mt-1 text-sm text-slate-500">Here's what's happening with your account.</p>
      </div>

      <WalletCard balance={user?.walletBalance ?? 0} />

      <div>
        <h2 className="font-display text-sm font-semibold text-ink-950">Quick services</h2>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {services.map((s) => (
            <ServiceCard key={s.to} {...s} />
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <h2 className="font-display text-sm font-semibold text-ink-950">Recent transactions</h2>
          <Link
            to="/transactions"
            className="flex items-center gap-1 text-sm font-medium text-ink-700 hover:text-ink-950"
          >
            View all
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="mt-3 rounded-xl border border-slate-200 bg-white px-4 sm:px-5">
          {loadingTransactions ? (
            <div className="divide-y divide-slate-100">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex items-center gap-3 py-4">
                  <div className="h-10 w-10 animate-pulse rounded-lg bg-slate-100" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 w-1/3 animate-pulse rounded bg-slate-100" />
                    <div className="h-2.5 w-1/4 animate-pulse rounded bg-slate-100" />
                  </div>
                </div>
              ))}
            </div>
          ) : transactions.length === 0 ? (
            <div className="py-2">
              <EmptyState
                icon={Receipt}
                title="No transactions yet"
                body="Your airtime, data, and wallet activity will show up here once you make your first purchase."
                action={
                  <Link to="/airtime" className="btn-primary">
                    Buy airtime
                  </Link>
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
      </div>
    </div>
  );
}

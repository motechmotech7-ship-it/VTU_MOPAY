import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Landmark, CreditCard, Receipt, ArrowRight, CheckCircle2 } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext.jsx";
import { walletApi } from "../api/walletApi.js";
import TransactionRow from "../components/dashboard/TransactionRow.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { formatNaira } from "../utils/format.js";

const QUICK_AMOUNTS = [1000, 2000, 5000, 10000, 20000, 50000];
const MIN_AMOUNT = 100;

const PAYMENT_METHODS = [
  {
    id: "card",
    label: "Debit / Credit card",
    description: "Visa, Mastercard, Verve",
    icon: CreditCard,
  },
  {
    id: "bank_transfer",
    label: "Bank transfer",
    description: "Pay from any Nigerian bank",
    icon: Landmark,
  },
];

export default function Wallet() {
  const { user, updateWalletBalance } = useAuth();
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [lastReceipt, setLastReceipt] = useState(null);

  const [transactions, setTransactions] = useState([]);
  const [loadingTransactions, setLoadingTransactions] = useState(true);

  async function loadTransactions() {
    setLoadingTransactions(true);
    try {
      const { data } = await walletApi.getWalletTransactions({ limit: 5 });
      setTransactions(data?.data?.transactions ?? []);
    } catch (err) {
      setTransactions([]);
    } finally {
      setLoadingTransactions(false);
    }
  }

  useEffect(() => {
    loadTransactions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function validate(numericAmount) {
    if (!numericAmount || Number.isNaN(numericAmount)) return "Enter an amount to fund";
    if (numericAmount < MIN_AMOUNT) return `Minimum funding amount is ${formatNaira(MIN_AMOUNT)}`;
    if (numericAmount > 1000000) return "Amount exceeds the maximum allowed per transaction";
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const numericAmount = Number(amount);
    const validationError = validate(numericAmount);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError("");
    setSubmitting(true);
    setLastReceipt(null);

    try {
      const { data } = await walletApi.fundWallet({ amount: numericAmount, paymentMethod });
      const { walletBalance, transaction } = data.data;

      updateWalletBalance(walletBalance);
      setLastReceipt(transaction);
      setAmount("");
      toast.success("Wallet funded successfully");
      loadTransactions();
    } catch (err) {
      toast.error(err?.message || "Could not fund wallet. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <h1 className="font-display text-xl font-semibold text-ink-950">Wallet</h1>
        <p className="mt-1 text-sm text-slate-500">
          Fund your wallet to buy airtime, data, and more.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Left: balance + fund form */}
        <div className="space-y-6 lg:col-span-3">
          <div className="rounded-2xl border border-gold-200/20 bg-gradient-to-br from-ink-800 to-ink-950 p-6 text-paper shadow-cardLg">
            <div className="text-xs text-paper/50">Current balance</div>
            <div className="mt-1.5 font-display text-3xl font-semibold tabular-nums sm:text-4xl">
              {formatNaira(user?.walletBalance ?? 0)}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="card space-y-5">
            <div>
              <h2 className="font-display text-sm font-semibold text-ink-950">Fund wallet</h2>
              <p className="mt-1 text-xs text-slate-500">
                Payments are processed through a secure sandbox gateway for now - your card
                details are never stored on our servers.
              </p>
            </div>

            <div>
              <label htmlFor="amount" className="label">
                Amount
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-sm text-slate-400">
                  ₦
                </span>
                <input
                  id="amount"
                  name="amount"
                  type="number"
                  min={MIN_AMOUNT}
                  step="1"
                  inputMode="numeric"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => {
                    setAmount(e.target.value);
                    if (error) setError("");
                  }}
                  className={`input pl-8 ${error ? "border-red-400 focus:border-red-500 focus:ring-red-100" : ""}`}
                  aria-invalid={!!error}
                  aria-describedby={error ? "amount-error" : undefined}
                />
              </div>
              {error && (
                <p id="amount-error" className="field-error">
                  {error}
                </p>
              )}

              <div className="mt-3 flex flex-wrap gap-2">
                {QUICK_AMOUNTS.map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => {
                      setAmount(String(value));
                      setError("");
                    }}
                    className={`denomination-chip transition ${
                      Number(amount) === value ? "!bg-gold-400 !text-ink-950 !border-gold-400" : ""
                    }`}
                  >
                    {formatNaira(value, { withSymbol: true })}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="label">Payment method</span>
              <div className="grid gap-3 sm:grid-cols-2">
                {PAYMENT_METHODS.map(({ id, label, description, icon: Icon }) => (
                  <label
                    key={id}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${
                      paymentMethod === id
                        ? "border-ink-950 bg-slate-50"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={id}
                      checked={paymentMethod === id}
                      onChange={() => setPaymentMethod(id)}
                      className="mt-1 accent-ink-950"
                    />
                    <div className="flex items-start gap-3">
                      <Icon size={18} className="mt-0.5 text-ink-700" />
                      <div>
                        <div className="text-sm font-medium text-ink-950">{label}</div>
                        <div className="text-xs text-slate-500">{description}</div>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="perforated" />

            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">You'll pay</span>
              <span className="font-display font-semibold text-ink-950">
                {formatNaira(Number(amount) || 0)}
              </span>
            </div>

            <button type="submit" disabled={submitting} className="btn-primary w-full">
              {submitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-paper/40 border-t-paper" />
                  Processing payment…
                </>
              ) : (
                <>Continue to payment</>
              )}
            </button>
          </form>

          {lastReceipt && (
            <div className="card flex items-start gap-3 border-primary-200 bg-primary-50">
              <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-primary-600" />
              <div className="min-w-0">
                <div className="text-sm font-semibold text-ink-950">Payment successful</div>
                <div className="mt-0.5 text-sm text-slate-600">
                  {formatNaira(lastReceipt.amount)} was added to your wallet.
                </div>
                <div className="mt-1 font-mono text-xs text-slate-500">
                  Ref: {lastReceipt.reference}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: recent wallet transactions */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-sm font-semibold text-ink-950">Recent deposits</h2>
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
                  title="No deposits yet"
                  body="Fund your wallet for the first time and it will show up here."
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
    </div>
  );
}

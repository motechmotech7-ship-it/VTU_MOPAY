import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, ChevronLeft, Smartphone } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext.jsx";
import { airtimeApi } from "../api/airtimeApi.js";
import { NETWORKS } from "../utils/networks.js";
import { formatNaira } from "../utils/format.js";
import { validatePhone } from "../utils/validators.js";

const QUICK_AMOUNTS = [100, 200, 500, 1000, 2000, 5000];
const MIN_AMOUNT = 50;
const MAX_AMOUNT = 50000;

const STEP = { FORM: "form", CONFIRM: "confirm", SUCCESS: "success" };

export default function Airtime() {
  const { user, updateWalletBalance } = useAuth();
  const [step, setStep] = useState(STEP.FORM);

  const [network, setNetwork] = useState("");
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState(null);

  const fee = 0;
  const numericAmount = Number(amount) || 0;
  const total = numericAmount + fee;

  function validateForm() {
    const next = {};
    if (!network) next.network = "Select a network provider";
    next.phone = validatePhone(phone);
    if (!numericAmount) next.amount = "Enter an amount";
    else if (numericAmount < MIN_AMOUNT || numericAmount > MAX_AMOUNT) {
      next.amount = `Amount must be between ${formatNaira(MIN_AMOUNT)} and ${formatNaira(MAX_AMOUNT)}`;
    }

    Object.keys(next).forEach((key) => {
      if (!next[key]) delete next[key];
    });
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleReview(e) {
    e.preventDefault();
    if (!validateForm()) return;
    setStep(STEP.CONFIRM);
  }

  async function handleConfirm() {
    setSubmitting(true);
    try {
      const { data } = await airtimeApi.purchase({ network, phone, amount: numericAmount });
      const { walletBalance, transaction } = data.data;

      updateWalletBalance(walletBalance);
      setReceipt(transaction);
      setStep(STEP.SUCCESS);
      toast.success("Airtime purchase successful");
    } catch (err) {
      toast.error(err?.message || "Airtime purchase failed. Please try again.");
      setStep(STEP.FORM);
    } finally {
      setSubmitting(false);
    }
  }

  function handleBuyAgain() {
    setNetwork("");
    setPhone("");
    setAmount("");
    setErrors({});
    setReceipt(null);
    setStep(STEP.FORM);
  }

  const selectedNetwork = NETWORKS.find((n) => n.id === network);

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <div>
        <h1 className="font-display text-xl font-semibold text-ink-950">Buy airtime</h1>
        <p className="mt-1 text-sm text-slate-500">
          Top up any Nigerian number instantly from your wallet.
        </p>
      </div>

      <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-3.5">
        <span className="text-sm text-slate-500">Wallet balance</span>
        <span className="font-display text-sm font-semibold text-ink-950">
          {formatNaira(user?.walletBalance ?? 0)}
        </span>
      </div>

      {step === STEP.FORM && (
        <form onSubmit={handleReview} className="card space-y-5">
          <div>
            <span className="label">Network</span>
            <div className="grid grid-cols-4 gap-2.5">
              {NETWORKS.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => {
                    setNetwork(n.id);
                    if (errors.network) setErrors((e) => ({ ...e, network: undefined }));
                  }}
                  className={`flex flex-col items-center gap-2 rounded-xl border p-3 transition ${
                    network === n.id
                      ? "border-ink-950 ring-2 ring-ink-950/10"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-full text-[11px] font-bold"
                    style={{ backgroundColor: n.color, color: n.textColor }}
                  >
                    {n.label.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="text-xs font-medium text-ink-900">{n.label}</span>
                </button>
              ))}
            </div>
            {errors.network && <p className="field-error">{errors.network}</p>}
          </div>

          <div>
            <label htmlFor="phone" className="label">
              Phone number
            </label>
            <input
              id="phone"
              type="tel"
              inputMode="tel"
              placeholder="080XXXXXXXX"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((er) => ({ ...er, phone: undefined }));
              }}
              className={`input ${errors.phone ? "border-red-400 focus:border-red-500 focus:ring-red-100" : ""}`}
              aria-invalid={!!errors.phone}
            />
            {errors.phone && <p className="field-error">{errors.phone}</p>}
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
                type="number"
                min={MIN_AMOUNT}
                inputMode="numeric"
                placeholder="0.00"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  if (errors.amount) setErrors((er) => ({ ...er, amount: undefined }));
                }}
                className={`input pl-8 ${errors.amount ? "border-red-400 focus:border-red-500 focus:ring-red-100" : ""}`}
                aria-invalid={!!errors.amount}
              />
            </div>
            {errors.amount && <p className="field-error">{errors.amount}</p>}

            <div className="mt-3 flex flex-wrap gap-2">
              {QUICK_AMOUNTS.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => {
                    setAmount(String(value));
                    if (errors.amount) setErrors((er) => ({ ...er, amount: undefined }));
                  }}
                  className={`denomination-chip transition ${
                    numericAmount === value ? "!bg-gold-400 !text-ink-950 !border-gold-400" : ""
                  }`}
                >
                  {formatNaira(value)}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="btn-primary w-full">
            Review purchase
          </button>
        </form>
      )}

      {step === STEP.CONFIRM && selectedNetwork && (
        <div className="card space-y-5">
          <button
            type="button"
            onClick={() => setStep(STEP.FORM)}
            className="flex items-center gap-1 text-sm font-medium text-ink-700 hover:text-ink-950"
          >
            <ChevronLeft size={16} />
            Edit details
          </button>

          <div className="rounded-xl border border-dashed border-slate-300 p-5">
            <div className="flex items-center gap-3">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold"
                style={{ backgroundColor: selectedNetwork.color, color: selectedNetwork.textColor }}
              >
                {selectedNetwork.label.slice(0, 2).toUpperCase()}
              </span>
              <div>
                <div className="text-sm font-semibold text-ink-950">{selectedNetwork.label} Airtime</div>
                <div className="text-xs text-slate-500">{phone}</div>
              </div>
            </div>

            <div className="perforated my-4" />

            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500">Airtime amount</dt>
                <dd className="font-medium text-ink-950">{formatNaira(numericAmount)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Fee</dt>
                <dd className="font-medium text-ink-950">{formatNaira(fee)}</dd>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2.5">
                <dt className="font-semibold text-ink-950">Total</dt>
                <dd className="font-display font-semibold text-ink-950">{formatNaira(total)}</dd>
              </div>
              <div className="flex justify-between text-xs text-slate-500">
                <dt>Wallet balance after purchase</dt>
                <dd>{formatNaira((user?.walletBalance ?? 0) - total)}</dd>
              </div>
            </dl>
          </div>

          <button
            type="button"
            onClick={handleConfirm}
            disabled={submitting}
            className="btn-primary w-full"
          >
            {submitting ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-paper/40 border-t-paper" />
                Confirming purchase…
              </>
            ) : (
              "Confirm purchase"
            )}
          </button>
        </div>
      )}

      {step === STEP.SUCCESS && receipt && (
        <div className="card space-y-5 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary-50 text-primary-600">
            <CheckCircle2 size={28} />
          </div>
          <div>
            <div className="font-display text-lg font-semibold text-ink-950">Airtime delivered</div>
            <p className="mt-1 text-sm text-slate-500">
              {formatNaira(receipt.amount)} airtime was sent to {phone}.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left text-sm">
            <div className="flex justify-between py-1">
              <span className="text-slate-500">Reference</span>
              <span className="font-mono text-xs text-ink-950">{receipt.reference}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-500">Status</span>
              <span className="font-medium text-primary-700">Successful</span>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={handleBuyAgain} className="btn-outline flex-1">
              <Smartphone size={16} />
              Buy more airtime
            </button>
            <Link to="/dashboard" className="btn-primary flex-1">
              Back to dashboard
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

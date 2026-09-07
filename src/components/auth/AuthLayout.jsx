import { Link } from "react-router-dom";
import { Wallet, ShieldCheck } from "lucide-react";

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="grid min-h-screen md:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-ink-950 p-10 text-paper md:flex">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-semibold">
          <Wallet size={20} className="text-gold-400" />
          Mopay
        </Link>

        <div className="max-w-sm">
          <p className="font-display text-2xl font-semibold leading-snug">
            "Funded my wallet on a Monday, haven't queued at a recharge stand since."
          </p>
          <p className="mt-4 text-sm text-paper/50">Adaeze O. — Mopay user</p>
        </div>

        <div className="flex items-center gap-2 text-xs text-paper/50">
          <ShieldCheck size={16} className="text-gold-400" />
          Passwords are hashed and card details are never stored.
        </div>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center bg-paper px-5 py-12">
        <div className="w-full max-w-sm">
          <Link
            to="/"
            className="mb-8 flex items-center gap-2 font-display text-lg font-semibold text-ink-950 md:hidden"
          >
            <Wallet size={20} className="text-gold-500" />
            Mopay
          </Link>

          <h1 className="font-display text-2xl font-semibold text-ink-950">{title}</h1>
          {subtitle && <p className="mt-2 text-sm text-slate-600">{subtitle}</p>}

          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}

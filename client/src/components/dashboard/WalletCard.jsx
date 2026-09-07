import { Link } from "react-router-dom";
import { Plus, Receipt } from "lucide-react";
import { formatNaira } from "../../utils/format.js";

export default function WalletCard({ balance }) {
  return (
    <div className="rounded-2xl border border-gold-200/20 bg-gradient-to-br from-ink-800 to-ink-950 p-6 text-paper shadow-cardLg sm:p-7">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs text-paper/50">Wallet balance</div>
          <div className="mt-1.5 font-display text-3xl font-semibold tabular-nums sm:text-4xl">
            {formatNaira(balance)}
          </div>
        </div>
        <div className="denomination-chip !border-gold-300/30 !bg-white/5 !text-gold-300">
          Active
        </div>
      </div>

      <div className="perforated-dark my-6" />

      <div className="flex flex-col gap-3 sm:flex-row">
        <Link to="/wallet" className="btn-gold flex-1">
          <Plus size={16} />
          Fund wallet
        </Link>
        <Link to="/transactions" className="btn-ghost-light flex-1">
          <Receipt size={16} />
          Transactions
        </Link>
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";

export default function ServiceCard({ to, icon: Icon, label, description }) {
  return (
    <Link
      to={to}
      className="group flex flex-col rounded-xl border border-slate-200 bg-white p-5 transition hover:border-ink-950 hover:shadow-card"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-ink-950 text-gold-400 transition group-hover:bg-gold-400 group-hover:text-ink-950">
        <Icon size={18} />
      </div>
      <div className="mt-3 font-display text-sm font-semibold text-ink-950">{label}</div>
      <div className="mt-1 text-xs text-slate-500">{description}</div>
    </Link>
  );
}

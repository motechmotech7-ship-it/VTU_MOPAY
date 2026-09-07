import { Link } from "react-router-dom";

export default function CTASection() {
  return (
    <section className="bg-paper py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-10 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink-950">
              Fund your wallet and top up in minutes
            </h2>
            <p className="mt-2 text-sm text-slate-600">No card details stored. Cancel anytime.</p>
          </div>
          <Link to="/register" className="btn-primary shrink-0">
            Create your account
          </Link>
        </div>
      </div>
    </section>
  );
}

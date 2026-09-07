import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ScratchCardIllustration from "./ScratchCardIllustration.jsx";
import HeroCarousel from "./HeroCarousel.jsx";

export default function HeroSection() {
  return (
    <section className="overflow-hidden bg-ink-950">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-[55%_45%] md:items-center">
          <div>
            <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-paper sm:text-5xl">
              Keep your line loaded, without the queue at the recharge stand.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-paper/60">
              Fund a wallet once, then buy airtime and data for MTN, Airtel, Glo, or 9mobile in a
              few taps. No card details stored, no waiting on delivery.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/register" className="btn-gold">
                Create your account
              </Link>
              <a href="#how-it-works" className="btn-ghost-light">
                See how it works
                <ArrowRight size={16} />
              </a>
            </div>

            <div className="mt-10 flex items-center gap-6 text-paper/50">
              <StatItem value="4" label="networks supported" />
              <div className="h-8 w-px bg-white/10" />
              <StatItem value="<30s" label="average delivery time" />
              <div className="h-8 w-px bg-white/10" />
              <StatItem value="0" label="card numbers stored" />
            </div>
          </div>

          <ScratchCardIllustration />
        </div>

        {/* Promotional image carousel */}
        <HeroCarousel />
      </div>
    </section>
  );
}

function StatItem({ value, label }) {
  return (
    <div>
      <div className="font-display text-xl font-semibold text-paper">{value}</div>
      <div className="text-xs">{label}</div>
    </div>
  );
}

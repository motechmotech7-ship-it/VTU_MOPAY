import { useEffect, useState } from "react";

/**
 * A digital riff on the physical recharge/scratch card that underpins the
 * whole VTU industry: a foil panel that reveals a balance the moment the
 * page loads. This is the hero's single orchestrated motion moment - no
 * other element on the page animates on load.
 */
export default function ScratchCardIllustration() {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setRevealed(true), 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-sm select-none">
      {/* Back card, peeking out for depth */}
      <div className="absolute -right-4 top-6 h-56 w-full rotate-6 rounded-2xl bg-ink-800/40" />

      <div className="relative -rotate-3 rounded-2xl border border-gold-200/30 bg-gradient-to-br from-ink-800 to-ink-950 p-6 shadow-cardLg">
        <div className="flex items-start justify-between">
          <div>
            <div className="font-display text-sm font-semibold tracking-tight text-gold-300">
              Mopay
            </div>
            <div className="mt-0.5 text-[11px] text-paper/50">Digital wallet</div>
          </div>
          <div className="denomination-chip !border-gold-300/30 !bg-white/5 !text-gold-300">
            MTN
          </div>
        </div>

        <div className="mt-8">
          <div className="text-[11px] text-paper/50">Wallet balance</div>
          <div
            className={`mt-1 font-display text-4xl font-semibold tabular-nums text-paper transition-all duration-700 ${
              revealed ? "opacity-100 blur-0" : "opacity-90 blur-md"
            }`}
          >
            ₦48,250.00
          </div>
        </div>

        <div className="perforated-dark my-6" />

        <div className="flex items-center justify-between text-paper/70">
          <div className="text-[11px]">
            <div className="text-paper/40">Phone</div>
            <div className="mt-0.5 font-medium text-paper">0803•••4471</div>
          </div>
          <div className="text-[11px] text-right">
            <div className="text-paper/40">Status</div>
            <div className="mt-0.5 font-medium text-primary-400">Delivered</div>
          </div>
        </div>
      </div>

      {/* Floating denomination chips, echoing recharge-card face values */}
      <div className="absolute -left-6 bottom-2 denomination-chip rotate-[-8deg] shadow-card">
        ₦500 data
      </div>
      <div className="absolute -right-2 -top-3 denomination-chip rotate-[6deg] shadow-card">
        ₦1,000 airtime
      </div>
    </div>
  );
}

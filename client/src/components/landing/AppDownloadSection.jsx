import { Send, FileText, Smartphone, ShieldCheck } from "lucide-react";
import appDownloadHero from "../../assets/app-promo/app-download-hero.jpg";

const highlights = [
  {
    icon: Send,
    title: "Send money",
    description: "Instant transfers to any bank",
  },
  {
    icon: FileText,
    title: "Pay bills",
    description: "Pay all your bills seamlessly",
  },
  {
    icon: Smartphone,
    title: "Buy airtime",
    description: "Airtime & data on the go",
  },
  {
    icon: ShieldCheck,
    title: "100% secure",
    description: "Your security is our priority",
  },
];

/**
 * Standalone "download the app" promo section for the landing page.
 *
 * The photo (`appDownloadHero`) is a placeholder hero visual — swap the
 * import above for real branded artwork whenever it's ready, no other
 * changes needed here.
 */
export default function AppDownloadSection() {
  return (
    <section className="overflow-hidden bg-ink-950 py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <div className="order-2 md:order-1">
          <h2 className="font-display text-3xl font-semibold leading-tight text-paper sm:text-4xl">
            Take Mopay wherever you go
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-paper/60">
            Fund your wallet, buy airtime and data, and pay bills in a few taps — right from your
            phone.
          </p>

          <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
            {highlights.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex flex-col items-start gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-600 text-white">
                  <Icon size={20} />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-paper">{title}</span>
                  <span className="mt-0.5 block text-xs text-paper/50">{description}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <p className="text-sm font-medium text-paper/70">Download Mopay now</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-white/10"
              >
                Get it on Google Play
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-white/10"
              >
                Download on the App Store
              </a>
            </div>
          </div>
        </div>

        <div className="order-1 md:order-2">
          <img
            src={appDownloadHero}
            alt="Person using the Mopay app on a smartphone"
            className="mx-auto max-h-[560px] w-full max-w-sm rounded-2xl object-cover shadow-cardLg"
          />
        </div>
      </div>
    </section>
  );
}

import { Wallet } from "lucide-react";

export default function LandingFooter() {
  return (
    <footer className="border-t border-white/10 bg-ink-950 text-paper/60">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 font-display text-lg font-semibold text-paper">
              <Wallet size={20} className="text-gold-400" />
              Mopay
            </div>
            <p className="mt-3 max-w-xs text-sm">
              Top up airtime and data, and manage your wallet, from one account.
            </p>
          </div>

          <FooterColumn
            title="Product"
            items={["Buy airtime", "Buy data", "Fund wallet", "Transaction history"]}
          />
          <FooterColumn title="Company" items={["About", "Contact", "Careers"]} />
          <FooterColumn title="Support" items={["Help centre", "Report an issue", "Terms of service", "Privacy policy"]} />
        </div>

        <div className="perforated-dark my-8" />

        <div className="flex flex-col gap-3 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Mopay. All rights reserved.</p>
          <p>Wallet funds are held for the sole purpose of purchasing airtime, data, and other listed services.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, items }) {
  return (
    <div>
      <div className="text-sm font-medium text-paper">{title}</div>
      <ul className="mt-3 space-y-2 text-sm">
        {items.map((item) => (
          <li key={item}>
            <a href="#" className="transition hover:text-paper">
              {item}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

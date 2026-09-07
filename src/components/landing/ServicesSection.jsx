import { Smartphone, Wifi, Wallet, Receipt } from "lucide-react";

const services = [
  {
    icon: Smartphone,
    name: "Airtime top-up",
    detail: "MTN, Airtel, Glo, 9mobile",
    price: "From ₦50",
  },
  {
    icon: Wifi,
    name: "Data bundles",
    detail: "Daily, weekly, and monthly plans",
    price: "From ₦100",
  },
  {
    icon: Wallet,
    name: "Wallet funding",
    detail: "Bank transfer or card",
    price: "No fees",
  },
  {
    icon: Receipt,
    name: "Transaction history",
    detail: "Every purchase, searchable",
    price: "Always free",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-paper py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-lg">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink-950">
            Everything you top up, in one place
          </h2>
          <p className="mt-3 text-slate-600">
            One wallet balance covers every network and every purchase type below.
          </p>
        </div>

        <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
          {services.map(({ icon: Icon, name, detail, price }) => (
            <div
              key={name}
              className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-ink-950 text-gold-400">
                  <Icon size={20} />
                </div>
                <div>
                  <div className="font-display text-base font-semibold text-ink-950">{name}</div>
                  <div className="text-sm text-slate-500">{detail}</div>
                </div>
              </div>
              <div className="denomination-chip sm:ml-4">{price}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

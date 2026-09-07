const steps = [
  {
    number: "1",
    title: "Fund your wallet",
    body: "Transfer from your bank or pay by card. Your balance updates as soon as the payment is verified.",
  },
  {
    number: "2",
    title: "Choose network and amount",
    body: "Pick a network, enter the phone number, and select an airtime amount or data plan.",
  },
  {
    number: "3",
    title: "Confirm and receive",
    body: "Review the total, confirm the purchase, and the top-up lands on the line within moments.",
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-paper py-20">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink-950">
          How it works
        </h2>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.number} className="relative">
              <div className="font-display text-5xl font-semibold text-gold-300">{s.number}</div>
              <h3 className="mt-4 font-display text-lg font-semibold text-ink-950">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.body}</p>
              {i < steps.length - 1 && (
                <div className="perforated-vertical absolute -right-5 top-3 hidden h-32 md:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

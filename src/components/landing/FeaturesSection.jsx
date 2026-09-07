const features = [
  {
    title: "Balance you can trust",
    body: "Your wallet balance only ever changes after a purchase is confirmed successful. If a top-up fails partway through, nothing is deducted.",
  },
  {
    title: "Built for every screen",
    body: "The same account works cleanly on your phone, tablet, or laptop, so a top-up is never blocked by which device is nearby.",
  },
  {
    title: "A record of every top-up",
    body: "Search and filter past purchases by network, type, or status, and pull up the reference for any transaction in seconds.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {features.map((f, i) => (
            <div key={f.title} className={i === 1 ? "md:mt-10" : ""}>
              <h3 className="font-display text-lg font-semibold text-ink-950">{f.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

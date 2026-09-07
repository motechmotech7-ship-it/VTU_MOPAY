import { ShieldCheck, KeyRound, EyeOff } from "lucide-react";

const points = [
  {
    icon: KeyRound,
    title: "Passwords are hashed, never stored in plain text",
    body: "Even in a breach, your password can't be read back out of the database.",
  },
  {
    icon: EyeOff,
    title: "Card details never touch our database",
    body: "Payments are processed by a licensed payment gateway; we only keep the confirmation.",
  },
  {
    icon: ShieldCheck,
    title: "Every request is authenticated",
    body: "Wallet and purchase actions require a signed-in session — no shared links to guess.",
  },
];

export default function SecuritySection() {
  return (
    <section id="security" className="bg-ink-950 py-20 text-paper">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-lg">
          <h2 className="font-display text-3xl font-semibold tracking-tight">
            Your wallet, handled carefully
          </h2>
          <p className="mt-3 text-paper/60">
            The parts of the platform that touch money are held to a higher standard than the
            rest of it.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {points.map(({ icon: Icon, title, body }) => (
            <div key={title}>
              <Icon size={22} className="text-gold-400" />
              <h3 className="mt-4 text-base font-medium text-paper">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-paper/55">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

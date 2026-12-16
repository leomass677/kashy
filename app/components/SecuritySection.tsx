import { Heading, wrap } from "./SiteChrome";

const tiers = [
  ["Tier 1", "BVN or NIN", "Start here"],
  ["Tier 2", "Government ID and selfie", "Higher limits"],
  ["Tier 3", "Proof of address", "Highest limits"],
];

export default function SecuritySection() {
  return (
    <section id="security" className="bg-tint py-24">
      <div className={wrap}>
        <Heading
          title="How Kashy protects your money"
          copy="From identity verification to transaction controls, here’s what Kashy checks and what you can manage."
        />
        <div className="grid items-start gap-8 md:grid-cols-2">
          <div>
            <h3 className="font-heading text-3xl font-semibold">Limits that grow as you verify</h3>
            <p className="mt-4 text-muted">
              Kashy follows CBN’s three KYC tiers. Your BVN and NIN are encrypted at rest, and one
              device is bound to your account.
            </p>
          </div>
          <ol className="divide-y divide-line rounded-sm border border-line bg-card px-5">
            {tiers.map(([tier, need, limit]) => (
              <li key={tier} className="flex items-start justify-between gap-4 py-4">
                <div>
                  <p className="font-semibold">{tier}</p>
                  <p className="text-sm text-muted">{need}</p>
                </div>
                <span className="text-sm font-semibold">{limit}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

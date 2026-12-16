import FadeIn from "./FadeIn";
import SplitDemo from "./SplitDemo";
import { Heading, wrap } from "./SiteChrome";

const advisorPermissions = ["Wallet", "Linked accounts", "Squads"];

export default function SquadsSection() {
  return (
    <section id="squads" className={`${wrap} py-24`}>
      <FadeIn>
        <Heading
          title="Everything your money needs in one app"
          copy="See what Kashy can do for your own money and the bills you share."
        />
      </FadeIn>
      <FadeIn delay={0.12}>
        <div className="grid items-start gap-8 md:grid-cols-2">
          <div>
            <h3 className="font-heading text-3xl font-semibold">Squads, splits and pools</h3>
            <p className="mt-4 text-muted">
              Persistent groups for flatmates, trips and couples. Splits are exact to the kobo, and
              the debt graph nets out who owes whom. Try a split method.
            </p>
          </div>
          <SplitDemo />
        </div>
      </FadeIn>
      <FadeIn delay={0.24} className="mt-12">
        <div className="grid items-center gap-8 rounded-3xl bg-[#111a12] p-7 text-white md:grid-cols-2 md:p-10">
          <div>
            <h3 className="font-heading text-3xl font-semibold">An AI advisor that asks first</h3>
            <p className="mt-4 text-white/75">
              Get a 7-day spending digest, category budgets and savings goals. Every figure is checked
              against your real ledger, and you choose what the AI can read.
            </p>
          </div>
          <fieldset className="rounded-2xl border border-white/15 p-5">
            <legend className="px-2 font-heading font-semibold">AI data access</legend>
            {advisorPermissions.map((permission, index) => (
              <label key={permission} className="flex cursor-pointer items-center justify-between py-3">
                {permission}
                <input
                  type="checkbox"
                  role="switch"
                  defaultChecked={index < 2}
                  className="peer sr-only"
                />
                <span className="h-6 w-11 rounded-full bg-white/20 p-1 peer-checked:bg-[#dde896] peer-focus-visible:ring-2 peer-focus-visible:ring-white after:block after:size-4 after:rounded-full after:bg-[#111a12] after:transition peer-checked:after:translate-x-5" />
              </label>
            ))}
          </fieldset>
        </div>
      </FadeIn>
    </section>
  );
}

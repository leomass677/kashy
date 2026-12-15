"use client";

import { useState } from "react";

type Theme = "light" | "dark";

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <svg
        aria-hidden="true"
        className="h-5 w-5 text-[#b8f738]"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path d="M3 17.5 9.3 7l4.2 5.1L18.8 4 21 6.2 13.5 18l-4.2-5.1L6.2 19H3v-1.5Z" fill="currentColor" />
      </svg>
      {!compact && (
        <span className="font-heading text-xl font-semibold tracking-tight">
          Kashy
        </span>
      )}
    </div>
  );
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
      <path d="M4 10h12m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PhoneMockup() {
  return (
    <div className="relative mx-auto h-[340px] w-[260px] md:h-[390px] md:w-[300px]">
      <div className="absolute left-1/2 top-0 h-full w-[172px] -translate-x-1/2 rounded-[38px] border-[5px] border-[#151515] bg-[#173a25] p-3 md:w-[190px]">
        <div className="mx-auto mb-4 h-5 w-16 rounded-full bg-[#0b120d]" />
        <div className="flex items-center justify-between text-[8px] text-white/70">
          <span>Good morning</span>
          <span className="h-5 w-5 rounded-full bg-[#b8f738] text-center text-[10px] leading-5 text-[#0a180f]">K</span>
        </div>
        <p className="mt-5 text-[9px] text-white/50">Total balance</p>
        <p className="font-heading text-xl font-semibold text-white">N7,750.50</p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-[#0b2516] p-3">
            <p className="text-[8px] text-white/45">Income</p>
            <p className="mt-2 text-xs font-semibold text-white">N40,000</p>
          </div>
          <div className="rounded-xl bg-[#b8f738] p-3 text-[#102417]">
            <p className="text-[8px] opacity-60">Expenses</p>
            <p className="mt-2 text-xs font-semibold">N32,249</p>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {["Send", "Save", "Cards"].map((item) => (
            <div key={item} className="rounded-lg border border-white/10 py-2 text-center text-[8px] text-white/70">
              {item}
            </div>
          ))}
        </div>
        <p className="mt-5 text-[9px] text-white/50">Recent activity</p>
        <div className="mt-2 space-y-2">
          {["Transfer", "Airtime", "Bills"].map((item, index) => (
            <div key={item} className="flex items-center justify-between rounded-lg bg-white/5 px-2 py-2">
              <span className="text-[8px] text-white/80">{item}</span>
              <span className="text-[8px] text-[#b8f738]">-{index + 2}500</span>
            </div>
          ))}
        </div>
      </div>

      <div className="animate-float absolute left-0 top-24 w-[112px] rounded-xl border border-[var(--border)] bg-[var(--card)] p-3">
        <div className="mb-2 flex items-center gap-2">
          <span className="h-5 w-5 rounded-full bg-[#b8f738]" />
          <span className="text-[8px] text-[var(--muted)]">Kashy card</span>
        </div>
        <p className="font-heading text-sm font-semibold">N7,750.50</p>
        <p className="mt-1 text-[7px] text-[var(--muted)]">Available balance</p>
      </div>

      <div className="animate-float-delayed absolute right-0 top-48 w-[122px] rounded-xl border border-[var(--border)] bg-[var(--card)] p-3">
        <p className="text-[8px] text-[var(--muted)]">Monthly spending</p>
        <p className="mt-1 font-heading text-sm font-semibold">N32,249</p>
        <div className="mt-3 h-1.5 rounded-full bg-[var(--soft)]">
          <div className="h-full w-[72%] rounded-full bg-[#b8f738]" />
        </div>
      </div>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7da82d]">{eyebrow}</p>
      <h2 className="font-heading text-3xl font-medium leading-tight tracking-tight md:text-5xl">{title}</h2>
      <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-[var(--muted)] md:text-base">{copy}</p>
    </div>
  );
}

const faqItems = [
  {
    question: "Is Kashy free?",
    answer: "Yes. Kashy is free to use for everyday money management, transfers, and shared goals.",
  },
  {
    question: "How does bank linking work?",
    answer: "You connect your bank through secure, regulated providers. Kashy can then organize balances and activity without storing your banking password.",
  },
  {
    question: "How does Squad debt simplification work?",
    answer: "Kashy calculates who owes what across a shared pool, then reduces the transfers needed to settle everyone fairly.",
  },
  {
    question: "Is my BVN/VIN safe?",
    answer: "Your identity details are encrypted in transit and at rest. Kashy uses them only where required for verification and account protection.",
  },
  {
    question: "How do I contact support?",
    answer: "Use the in-app support option or email the Kashy team. We respond to account questions as quickly as possible.",
  },
];

export default function Home() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div
      data-theme={theme}
      className="theme-shell min-h-screen overflow-hidden bg-[var(--bg)] text-[var(--fg)]"
    >
      <header className="relative z-20 border-b border-[var(--border)]">
        <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 md:px-8">
          <a href="#top" aria-label="Kashy home">
            <Logo />
          </a>
          <div className="hidden items-center gap-8 text-sm text-[var(--muted)] md:flex">
            <a className="transition-colors hover:text-[var(--fg)]" href="#features">Features</a>
            <a className="transition-colors hover:text-[var(--fg)]" href="#squads">Squads</a>
            <a className="transition-colors hover:text-[var(--fg)]" href="#security">Security</a>
            <a className="transition-colors hover:text-[var(--fg)]" href="#faq">FAQ</a>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--fg)] transition-colors hover:border-[#b8f738]"
            >
              {theme === "dark" ? (
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              ) : (
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                  <path d="M20 15.2A8.6 8.6 0 0 1 8.8 4 8.6 8.6 0 1 0 20 15.2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
              )}
            </button>
            <a
              href="#get-started"
              className="rounded-full bg-[#b8f738] px-5 py-2.5 text-sm font-semibold text-[#102417] transition-transform hover:-translate-y-0.5"
            >
              Get Kashy
            </a>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="relative px-5 pb-24 pt-24 md:px-8 md:pb-32 md:pt-32">
          <div aria-hidden="true" className="absolute left-1/2 top-16 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#b8f738]/[0.035]" />
          <div className="relative mx-auto max-w-6xl text-center">
            <p className="mb-5 inline-flex rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#85bd32]">
              Personal finance, reimagined
            </p>
            <h1 className="mx-auto max-w-4xl font-heading text-5xl font-medium leading-[0.96] tracking-[-0.04em] md:text-7xl lg:text-[84px]">
              All your money,<br />in one place
            </h1>
            <p className="mx-auto mt-7 max-w-xl text-sm leading-6 text-[var(--muted)] md:text-base">
              Your non-wallet for every bank, bill, and shared expense. See everything in one calm view and make better money moves.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href="#get-started" className="inline-flex items-center gap-2 rounded-full bg-[#b8f738] px-6 py-3 text-sm font-semibold text-[#102417] transition-transform hover:-translate-y-0.5">
                Get started <ArrowIcon />
              </a>
              <a href="#features" className="rounded-full border border-[var(--border)] bg-[var(--card)] px-6 py-3 text-sm font-semibold transition-colors hover:border-[#b8f738]">
                See how it works
              </a>
            </div>
            <div className="mt-14 md:mt-20">
              <PhoneMockup />
            </div>
            <div className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-x-8 gap-y-3 text-xs text-[var(--muted)]">
              {["Anchor", "Mono", "Nuban", "Opay", "Kuda"].map((bank) => (
                <span key={bank} className="font-heading font-semibold">{bank}</span>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="px-5 py-24 md:px-8 md:py-32">
          <SectionHeading
            eyebrow="Why Kashy"
            title="Less juggling. More clarity."
            copy="Bring your wallet, banks, and shared expenses together without giving up control of your data."
          />
          <div className="mx-auto mt-14 grid max-w-6xl gap-4 md:grid-cols-3">
            {[
              ["01", "Bring your banks together", "See every balance and transaction in one calm, organized view."],
              ["02", "Send and split money", "Move money quickly and split shared costs without the back-and-forth."],
              ["03", "See where your money goes", "Understand spending patterns and make every plan easier to follow."],
            ].map(([number, title, copy]) => (
              <article key={number} className="group rounded-3xl border border-[var(--border)] bg-[var(--card)] p-7 transition-colors hover:border-[#b8f738]/50 md:p-8">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#b8f738]/10 text-xs font-semibold text-[#85bd32]">{number}</span>
                <h3 className="mt-8 font-heading text-2xl font-medium leading-tight">{title}</h3>
                <p className="mt-4 text-sm leading-6 text-[var(--muted)]">{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="squads" className="px-5 py-24 md:px-8 md:py-32">
          <SectionHeading
            eyebrow="The Kashy toolkit"
            title="Everything your money needs in one app"
            copy="See what Kashy can do for your own money and the people you share it with."
          />
          <div className="mx-auto mt-14 max-w-6xl overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)]">
            <div className="grid md:grid-cols-[1fr_1.05fr]">
              <div className="p-7 md:p-10">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#85bd32]">Squads</p>
                <h3 className="mt-4 font-heading text-3xl font-medium leading-tight">Squads, splits and pools</h3>
                <p className="mt-4 max-w-md text-sm leading-6 text-[var(--muted)]">
                  Create a group, add members, and track shared spending in one place. Kashy keeps every contribution clear.
                </p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {["Equal", "Percentage", "Share", "Pool"].map((item) => (
                    <span key={item} className="rounded-full bg-[var(--soft)] px-4 py-2 text-xs">{item}</span>
                  ))}
                </div>
              </div>
              <div className="border-t border-[var(--border)] p-7 md:border-l md:border-t-0 md:p-10">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-[var(--muted)]">Split amount</p>
                    <p className="mt-1 font-heading text-2xl font-semibold">N100,000</p>
                  </div>
                  <span className="rounded-full bg-[#b8f738]/15 px-3 py-1.5 text-[10px] font-semibold text-[#85bd32]">4 people</span>
                </div>
                <div className="mt-7 space-y-3">
                  {[
                    ["M", "Mariam", "N25,000"],
                    ["J", "Jide", "N25,000"],
                    ["A", "Ada", "N25,000"],
                    ["T", "Tobi", "N25,000"],
                  ].map(([initial, name, amount]) => (
                    <div key={name} className="flex items-center gap-3 rounded-xl border border-[var(--border)] p-3">
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--soft)] text-xs font-semibold">{initial}</span>
                      <span className="flex-1 text-sm">{name}</span>
                      <span className="text-sm font-semibold">{amount}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-4 grid max-w-6xl gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-7 md:p-10">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#85bd32]">AI advisor</p>
              <h3 className="mt-4 font-heading text-3xl font-medium">An AI advisor that asks first</h3>
              <p className="mt-4 text-sm leading-6 text-[var(--muted)]">Get a clear, personalized answer based on your goals and current financial picture.</p>
              <div className="mt-8 flex flex-wrap gap-2">
                {["Budget", "Savings goals", "Friday digest"].map((item) => (
                  <span key={item} className="rounded-full bg-[var(--soft)] px-4 py-2 text-xs">{item}</span>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-[var(--border)] bg-[#13221a] p-7 text-white md:p-10">
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-xl font-medium">AI data access</h3>
                <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] text-white/60">Private</span>
              </div>
              {["Monthly spending", "Savings goals", "Account balances"].map((item) => (
                <div key={item} className="mt-6 flex items-center justify-between border-b border-white/10 pb-4 text-sm text-white/70">
                  <span>{item}</span>
                  <span className="h-5 w-9 rounded-full bg-[#b8f738] p-0.5">
                    <span className="block h-4 w-4 translate-x-4 rounded-full bg-[#102417]" />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="security" className="px-5 py-24 md:px-8 md:py-32">
          <SectionHeading
            eyebrow="Security & compliance"
            title="How Kashy protects your money"
            copy="From identity verification to transaction controls, Kashy is designed to keep you informed."
          />
          <div className="mx-auto mt-14 grid max-w-6xl gap-4 md:grid-cols-2">
            <article className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-7 md:p-10">
              <h3 className="font-heading text-2xl font-medium">Limits that grow as you verify</h3>
              <p className="mt-4 text-sm leading-6 text-[var(--muted)]">Complete verification in stages to unlock higher transaction limits and more account features.</p>
              <div className="mt-8 flex flex-wrap gap-2">
                {["Email", "Phone", "BVN", "NIN"].map((item) => (
                  <span key={item} className="rounded-full bg-[var(--soft)] px-4 py-2 text-xs">{item}</span>
                ))}
              </div>
            </article>
            <article className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-7 md:p-10">
              <h3 className="font-heading text-2xl font-medium">Your verification</h3>
              <div className="mt-6 space-y-3">
                {[
                  ["Identity", "Verified"],
                  ["Phone number", "Verified"],
                  ["Bank account", "Linked"],
                  ["Daily limit", "N500,000"],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between border-b border-[var(--border)] pb-3 text-sm">
                    <span className="text-[var(--muted)]">{label}</span>
                    <span className="font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section id="faq" className="px-5 py-24 md:px-8 md:py-32">
          <SectionHeading
            eyebrow="The Kashy toolkit"
            title="Questions, answered"
            copy="See what Kashy can do for your own money and the people you share it with."
          />
          <div className="mx-auto mt-14 grid max-w-6xl gap-8 md:grid-cols-[0.72fr_1.28fr]">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#85bd32]">Security</p>
              <h3 className="mt-4 font-heading text-4xl font-medium leading-tight">You&apos;re in control of your data</h3>
              <p className="mt-5 text-sm leading-6 text-[var(--muted)]">Your data stays encrypted and private. Kashy never sells your information or uses it without your permission.</p>
            </div>
            <div className="space-y-3">
              {faqItems.map((item, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={item.question} className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)]">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center gap-4 px-5 py-5 text-left"
                    >
                      <span className={`grid h-6 w-6 place-items-center rounded-full ${isOpen ? "bg-[#b8f738] text-[#102417]" : "bg-[var(--soft)]"}`}>
                        {isOpen ? "−" : "+"}
                      </span>
                      <span className="flex-1 font-heading text-base font-medium">{item.question}</span>
                    </button>
                    {isOpen && (
                      <p className="px-5 pb-5 pl-[60px] text-sm leading-6 text-[var(--muted)]">{item.answer}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="get-started" className="px-5 py-24 md:px-8 md:py-32">
          <div className="mx-auto max-w-6xl rounded-[32px] border border-[var(--border)] bg-[var(--card)] px-6 py-16 text-center md:px-12 md:py-20">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#85bd32]">Start today</p>
            <h2 className="mx-auto mt-5 max-w-2xl font-heading text-4xl font-medium leading-tight md:text-5xl">Bring your money together</h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-6 text-[var(--muted)]">A calmer way to see, send, save, and share money — all in one place.</p>
            <a href="#top" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#b8f738] px-6 py-3 text-sm font-semibold text-[#102417] transition-transform hover:-translate-y-0.5">
              Get Kashy <ArrowIcon />
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] px-5 py-8 md:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 md:flex-row">
          <Logo />
          <p className="text-xs text-[var(--muted)]">© 2026 Kashy. All rights reserved.</p>
          <div className="flex gap-5 text-xs text-[var(--muted)]">
            <a href="#features" className="hover:text-[var(--fg)]">Features</a>
            <a href="#security" className="hover:text-[var(--fg)]">Security</a>
            <a href="#faq" className="hover:text-[var(--fg)]">FAQ</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

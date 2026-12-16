"use client";
import { useState } from "react";

const people = ["Amina", "Terry", "Muktar"];
const modes = {
  Equal: [1, 1, 1],
  Exact: [5000, 3000, 2000],
  Percentage: [40, 35, 25],
  Share: [2, 1, 1],
};
type Mode = keyof typeof modes;

// Work in kobo so the parts always add up to the total.
function split(total: number, weights: number[]) {
  const sum = weights.reduce((a, b) => a + b, 0);
  const parts = weights.map((w) => Math.floor((total * w) / sum));
  const left = total - parts.reduce((a, b) => a + b, 0);
  return parts.map((p, i) => (i < left ? p + 1 : p));
}

const naira = (kobo: number) =>
  "₦" + (kobo / 100).toLocaleString("en-NG", { minimumFractionDigits: 2 });

export default function SplitDemo() {
  const [mode, setMode] = useState<Mode>("Equal");
  const amounts = split(1_000_000, modes[mode]);

  return (
    <div className="rounded-2xl border border-line bg-card p-5">
      <p className="font-heading text-xl font-semibold">Split ₦10,000.00</p>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Split method">
        {(Object.keys(modes) as Mode[]).map((m) => (
          <button key={m} type="button" onClick={() => setMode(m)} aria-pressed={m === mode}
            className="rounded-lg border border-line px-3 py-2 text-sm aria-pressed:bg-brand aria-pressed:text-on-brand">
            {m}
          </button>
        ))}
      </div>
      <ul className="mt-4 divide-y divide-line" aria-live="polite">
        {people.map((name, i) => (
          <li key={name} className="flex items-center gap-3 py-3">
            <span className="grid size-9 place-items-center rounded-full bg-tint text-sm font-semibold">{name[0]}</span>
            <span className="flex-1">{name}</span>
            <span className="font-semibold tabular-nums">{naira(amounts[i])}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
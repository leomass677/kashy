"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { Heading, wrap } from "./SiteChrome";

const faqs = [
  { question: "Is Kashy free?", answer: "Yes. Kashy is free to use for everyday money management." },
  { question: "How does bank linking work?", answer: "You connect supported banks through Mono and choose what the AI advisor can see." },
  { question: "How does Squad debt simplification work?", answer: "Kashy nets balances across the squad, so if Ada owes Chidi and Chidi owes you, fewer payments settle everyone up." },
  { question: "Is my BVN/NIN safe?", answer: "Yes. They are encrypted at rest, and the AI advisor never reads your data unless you switch it on." },
  { question: "How do I contact support?", answer: "Use the support option in the app or email the Kashy team." },
];

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <MotionConfig reducedMotion="user">
      <section id="faq" className={`${wrap} py-24`}>
        <Heading title="Questions, answered" copy="You’re in control of your data." />
        <div className="mx-auto max-w-2xl divide-y divide-line border-y border-line">
          {faqs.map(({ question, answer }, i) => {
            const isOpen = open === i;
            return (
              <div key={question}>
                <h3>
                  <button
                    type="button"
                    id={`faq-button-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left font-medium"
                  >
                    {question}
                    <ChevronDown aria-hidden="true" className={`size-5 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-button-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pr-9 leading-7 text-muted">{answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </MotionConfig>
  );
}
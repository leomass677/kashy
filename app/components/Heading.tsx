"use client";

import { MotionConfig, motion } from "motion/react";

export function Heading({ title, copy }: { title: string; copy: string }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mx-auto mb-12 max-w-2xl md:text-center"
      >
        <h2 className="font-heading text-4xl font-medium tracking-tight text-balance md:text-5xl">{title}</h2>
        <p className="mt-4 text-muted text-pretty">{copy}</p>
      </motion.div>
    </MotionConfig>
  );
}
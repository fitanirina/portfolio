"use client";

import { motion } from "framer-motion";

export default function SectionTitle({
  command,
  title,
}: {
  command: string;
  title: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="mb-12"
    >
      <p className="text-sm font-medium text-muted">
        <span className="text-accent">$</span> {command}
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
        {title}
      </h1>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 60 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mt-4 h-1 rounded-full bg-gradient-to-r from-accent to-secondary"
      />
    </motion.div>
  );
}
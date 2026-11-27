"use client";

import { motion } from "motion/react";
import { EXPO } from "@/components/ui";

/** Soft page transition — re-mounts on every route change. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      className="flex flex-1 flex-col"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EXPO }}
    >
      {children}
    </motion.div>
  );
}

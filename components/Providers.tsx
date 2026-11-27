"use client";

import { MotionConfig } from "motion/react";
import { LocaleProvider } from "./i18n/LocaleProvider";
import type { ReactNode } from "react";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <LocaleProvider>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LocaleProvider>
  );
}

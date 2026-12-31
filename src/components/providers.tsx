"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { MotionConfig } from "framer-motion";
import { Toaster } from "sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange
    >
      <MotionConfig reducedMotion="user">
        {children}
        <Toaster
          position="bottom-right"
          richColors
          toastOptions={{
            className:
              "!bg-[var(--bg-card)] !border !border-[var(--border-subtle)] !text-[var(--text-primary)]",
          }}
        />
      </MotionConfig>
    </NextThemesProvider>
  );
}

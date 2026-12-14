"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle } from "@phosphor-icons/react";
import { ScrollProgressBar } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ReaderModal, type ReaderModalTarget } from "@/components/ReaderModal";
import { motionTokens, springs } from "@/lib/motion-tokens";

interface SiteShellContextValue {
  openChapterModal: () => void;
  openBlogModal: (id: string) => void;
  showToast: (msg: string) => void;
}

const SiteShellContext = createContext<SiteShellContextValue | null>(null);

export function useSiteShell() {
  const ctx = useContext(SiteShellContext);
  if (!ctx) {
    throw new Error("useSiteShell must be used inside SiteShell");
  }
  return ctx;
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [readerTarget, setReaderTarget] = useState<ReaderModalTarget>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const openChapterModal = useCallback(() => {
    setReaderTarget({ type: "chapter" });
  }, []);

  const openBlogModal = useCallback((id: string) => {
    setReaderTarget({ type: "blog", id });
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? null : curr));
    }, 3400);
  }, []);

  return (
    <SiteShellContext.Provider
      value={{ openChapterModal, openBlogModal, showToast }}
    >
      <ScrollProgressBar />
      <Navbar onOpenChapter={openChapterModal} />
      <main
        id="main-content"
        className="relative w-full max-w-full overflow-x-clip"
      >
        {children}
      </main>
      <Footer onOpenChapter={openChapterModal} />

      <ReaderModal
        target={readerTarget}
        onClose={() => setReaderTarget(null)}
        onJumpToSubscribe={() => router.push("/blog#newsletter")}
        onJumpToCoaching={() => router.push("/coaching#waitlist")}
      />

      <AnimatePresence>
        {toastMsg && (
          <motion.div
            key="site-toast"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: motionTokens.distance.md, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: motionTokens.distance.sm, scale: 0.96 }}
            transition={springs.snappy}
            className="fixed bottom-5 left-1/2 z-[110] flex max-w-[92vw] -translate-x-1/2 items-center gap-2 rounded-full border border-[#C7903B]/45 bg-[#121C16] px-5 py-3 text-xs sm:text-sm font-semibold text-[#F6F2EA] shadow-2xl"
          >
            <CheckCircle
              size={17}
              weight="fill"
              className="shrink-0 text-[#5EC27D]"
            />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </SiteShellContext.Provider>
  );
}

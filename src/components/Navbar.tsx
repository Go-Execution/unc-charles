"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  BookOpenText,
  List,
  PhoneCall,
  ShoppingBag,
  X,
} from "@phosphor-icons/react";
import { CLIENT_INFO } from "@/data/siteData";
import { motionTokens, springs } from "@/lib/motion-tokens";
import { LivePulseDot } from "@/components/MotionPrimitives";

const NAV_ITEMS = [
  { label: "Books", href: "#books" },
  { label: "Cups, Hats & Tees", href: "#merch" },
  { label: "Courses & Coaching", href: "#coaching" },
  { label: "Blog", href: "#blog" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({
  bagCount,
  onOpenBag,
  onOpenChapter,
}: {
  bagCount: number;
  onOpenBag: () => void;
  onOpenChapter: () => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 w-full max-w-full overflow-x-clip border-b border-[#181614]/10 bg-[#F6F2EA]/88 backdrop-blur-xl shadow-[inset_0_-1px_0_rgba(255,255,255,0.65)]">
      {/* Top Almanac Dispatch Strip */}
      <div className="border-b border-[#F6F2EA]/10 bg-[#121C16] text-[#F6F2EA]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8 font-mono text-[10px] sm:text-[11px] tracking-[0.06em] sm:tracking-[0.08em]">
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <LivePulseDot />
            <span className="truncate uppercase">
              Book One Live on Amazon • Volumes II &amp; III In Progress
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4 shrink-0 text-[#C7903B]">
            <a
              href={CLIENT_INFO.phoneHref}
              className="hover:text-[#F6F2EA] transition-colors"
            >
              {CLIENT_INFO.phoneDisplay}
            </a>
            <span aria-hidden="true" className="text-[#F6F2EA]/30">
              •
            </span>
            <a
              href={`mailto:${CLIENT_INFO.email}`}
              className="hover:text-[#F6F2EA] transition-colors"
            >
              {CLIENT_INFO.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[68px] sm:h-[74px] max-w-7xl items-center justify-between gap-2 sm:gap-4 px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          className="group flex min-w-0 flex-1 lg:flex-none items-center gap-2.5 sm:gap-3 rounded-xl py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84A27]"
        >
          <span
            aria-hidden="true"
            className="grid h-9 w-9 sm:h-11 sm:w-11 shrink-0 place-items-center rounded-xl bg-[#121C16] p-[3px] shadow-sm transition-transform duration-200 group-hover:scale-[1.03]"
          >
            <span className="grid h-full w-full place-items-center rounded-[8px] sm:rounded-[9px] border border-dashed border-[#C7903B]/80 font-display text-sm sm:text-base font-bold text-[#F6F2EA]">
              UC
            </span>
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate font-display text-[15px] sm:text-lg xl:text-xl font-semibold tracking-tight text-[#181614]">
              Uncle Charles Can Help
            </span>
            <span className="truncate font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#7A7165]">
              By Charles Geer
            </span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="pressable whitespace-nowrap text-sm font-medium text-[#524B42] hover:text-[#181614] rounded-md px-1 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B84A27]"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenChapter}
            className="pressable hidden sm:inline-flex items-center gap-2 rounded-full border border-[#181614]/18 bg-[#FCFAF5] px-4 py-2 text-xs font-semibold text-[#181614] hover:border-[#181614]/40"
          >
            <BookOpenText size={15} weight="duotone" className="text-[#B84A27]" />
            <span>Free Chapter</span>
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open shopping bag (${bagCount} items)`}
            className="pressable inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#121C16] px-3 sm:px-4 py-2 sm:py-2.5 text-xs font-semibold text-[#F6F2EA] shadow-sm hover:bg-[#1B2A21]"
          >
            <ShoppingBag size={16} weight="duotone" className="text-[#C7903B]" />
            <span className="hidden sm:inline">Bag</span>
            <motion.span
              key={bagCount}
              initial={{ scale: 0.85, opacity: 0.7 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={springs.bouncy}
              className="grid min-w-[20px] h-5 place-items-center rounded-full bg-[#C7903B] px-1.5 font-mono text-[11px] font-bold text-[#121C16]"
            >
              {bagCount}
            </motion.span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="pressable inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-[#181614]/18 bg-[#FCFAF5] text-[#181614]"
          >
            {mobileOpen ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, y: -motionTokens.distance.sm }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -motionTokens.distance.sm }}
            transition={{
              duration: motionTokens.duration.fast,
              ease: motionTokens.easing.snappyOut,
            }}
            className="lg:hidden border-t border-[#181614]/12 bg-[#FCFAF5] px-4 py-5 sm:px-6 shadow-xl"
          >
            <div className="flex flex-col divide-y divide-[#181614]/8">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 font-display text-lg font-medium text-[#181614] active:opacity-70"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="mt-4 flex flex-col gap-2.5 pt-3 border-t border-[#181614]/10">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenChapter();
                }}
                className="pressable inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#B84A27] px-5 py-3.5 text-sm font-semibold text-[#FCF9F3]"
              >
                <BookOpenText size={18} weight="bold" />
                <span>Read Chapter One Free</span>
              </button>
              <a
                href={CLIENT_INFO.phoneHref}
                className="pressable inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#181614]/16 bg-[#F6F2EA] px-4 py-3 font-mono text-xs font-medium text-[#181614]"
              >
                <PhoneCall size={15} className="text-[#B84A27]" />
                <span>{CLIENT_INFO.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

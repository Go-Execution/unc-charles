"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  BookBookmark,
  ShoppingBag,
  X,
} from "@phosphor-icons/react";
import {
  BLOG_DISPATCHES,
  CLIENT_INFO,
  MERCH_PRODUCTS,
  SAMPLE_CHAPTER,
  type MerchProduct,
} from "@/data/siteData";
import { motionTokens, springs } from "@/lib/motion-tokens";

export type ReaderModalTarget =
  | { type: "chapter" }
  | { type: "blog"; id: string }
  | null;

export function ReaderModal({
  target,
  onClose,
  onAddProduct,
  onJumpToSubscribe,
}: {
  target: ReaderModalTarget;
  onClose: () => void;
  onAddProduct: (product: MerchProduct, variant: string) => void;
  onJumpToSubscribe: () => void;
}) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!target) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [target, onClose]);

  const dispatch =
    target?.type === "blog"
      ? BLOG_DISPATCHES.find((d) => d.id === target.id)
      : null;

  const pairedProduct = dispatch
    ? MERCH_PRODUCTS.find((p) => p.id === dispatch.pairedProductId)
    : MERCH_PRODUCTS[0];

  return (
    <AnimatePresence>
      {target && (
        <>
          <motion.div
            key="reader-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: motionTokens.duration.fast }}
            onClick={onClose}
            className="fixed inset-0 z-[95] bg-[#121C16]/65 backdrop-blur-xs"
          />

          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 pointer-events-none">
            <motion.div
              key={target.type === "chapter" ? "chapter" : target.id}
              role="dialog"
              aria-modal="true"
              aria-labelledby="reader-dialog-title"
              initial={
                reduce
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      scale: motionTokens.scale.modalEnter,
                      y: motionTokens.distance.sm,
                    }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                reduce
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      scale: motionTokens.scale.modalEnter,
                      y: motionTokens.distance.xs,
                    }
              }
              transition={springs.gentle}
              className="pointer-events-auto flex max-h-[86dvh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#181614]/20 bg-[#FCFAF5] shadow-2xl"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between gap-4 border-b border-[#181614]/10 bg-[#F6F2EA] px-6 py-4">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B84A27]">
                  <BookBookmark size={16} weight="duotone" />
                  <span>
                    {target.type === "chapter"
                      ? SAMPLE_CHAPTER.kicker
                      : `${dispatch?.issue} • ${dispatch?.category} • ${dispatch?.readTime}`}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close reader"
                  className="pressable grid h-9 w-9 place-items-center rounded-full border border-[#181614]/15 bg-[#FCFAF5] text-[#181614]"
                >
                  <X size={17} weight="bold" />
                </button>
              </div>

              {/* Scrollable Literary Content */}
              <div className="overflow-y-auto px-6 py-7 sm:px-9 space-y-6">
                <h2
                  id="reader-dialog-title"
                  className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#181614] leading-tight"
                >
                  {target.type === "chapter"
                    ? SAMPLE_CHAPTER.title
                    : dispatch?.title}
                </h2>

                <div className="space-y-4 text-base text-[#524B42] leading-relaxed">
                  {(target.type === "chapter"
                    ? SAMPLE_CHAPTER.paragraphs
                    : dispatch?.paragraphs || []
                  ).map((p, idx) => (
                    <p
                      key={idx}
                      className={
                        idx === 0
                          ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:leading-[0.88] first-letter:text-[#B84A27]"
                          : ""
                      }
                    >
                      {p}
                    </p>
                  ))}
                </div>

                {/* Highlighted Takeaway Rule */}
                <div className="rounded-2xl border-l-4 border-[#C7903B] bg-[#ECE5D7]/65 px-5 py-4 font-display text-base italic text-[#181614]">
                  {target.type === "chapter"
                    ? SAMPLE_CHAPTER.takeawayRule
                    : dispatch?.takeawayRule}
                </div>

                {/* Built-in Content -> Email + Product Flywheel Callout */}
                <div className="atelier-card rounded-2xl p-5 space-y-3.5">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B84A27]">
                    {target.type === "chapter"
                      ? "Continue Reading on Amazon"
                      : "Content-to-Email & Merch Flywheel"}
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-[#181614]">
                    {target.type === "chapter"
                      ? "Order Book One on Amazon — or Pair It With a Morning Mug"
                      : "Enjoyed this dispatch? Join the Tuesday Porch List or grab the paired gear."}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    {target.type === "chapter" ? (
                      <a
                        href={CLIENT_INFO.amazonUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pressable inline-flex items-center gap-2 rounded-xl bg-[#B84A27] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#FCF9F3]"
                      >
                        <span>Order Book One on Amazon</span>
                        <ArrowUpRight size={15} weight="bold" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onJumpToSubscribe();
                        }}
                        className="pressable inline-flex items-center gap-2 rounded-xl bg-[#B84A27] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#FCF9F3]"
                      >
                        <span>Join Free Porch Letter</span>
                        <ArrowUpRight size={15} weight="bold" />
                      </button>
                    )}

                    {pairedProduct && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onAddProduct(pairedProduct, pairedProduct.variants[0]);
                        }}
                        className="pressable inline-flex items-center gap-2 rounded-xl border border-[#181614]/18 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#181614]"
                      >
                        <ShoppingBag size={15} weight="duotone" className="text-[#B84A27]" />
                        <span>
                          Add {pairedProduct.title} (${pairedProduct.price})
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

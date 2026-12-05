"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  CheckCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash,
  Truck,
  X,
} from "@phosphor-icons/react";
import { motionTokens, springs } from "@/lib/motion-tokens";

export interface CartItem {
  key: string;
  id: string;
  title: string;
  price: number;
  image: string;
  variant: string;
  qty: number;
}

const FREE_SHIPPING_GOAL = 65;

export function BagDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemove,
}: {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
}) {
  const [checkoutNotice, setCheckoutNotice] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!isOpen) {
      setCheckoutNotice(false);
      return;
    }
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
  }, [isOpen, onClose]);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const remaining = Math.max(0, FREE_SHIPPING_GOAL - subtotal);
  const progressRatio = Math.min(1, subtotal / FREE_SHIPPING_GOAL);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="bag-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: motionTokens.duration.fast }}
            onClick={onClose}
            className="fixed inset-0 z-[80] bg-[#121C16]/55 backdrop-blur-[3px]"
          />

          <motion.aside
            key="bag-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="bag-drawer-heading"
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={{
              duration: motionTokens.duration.normal,
              ease: motionTokens.easing.drawer,
            }}
            className="fixed inset-y-0 right-0 z-[90] flex w-full max-w-md flex-col border-l border-[#181614]/15 bg-[#FCFAF5] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#181614]/10 px-6 py-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7A7165]">
                  Uncle Charles General Store
                </p>
                <h2
                  id="bag-drawer-heading"
                  className="font-display text-2xl font-semibold text-[#181614]"
                >
                  Your Shopping Bag
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close shopping bag"
                className="pressable grid h-9 w-9 place-items-center rounded-full border border-[#181614]/16 bg-[#F6F2EA] text-[#181614]"
              >
                <X size={18} weight="bold" />
              </button>
            </div>

            {/* GPU scaleX Free Shipping Bar (never animates width) */}
            <div className="border-b border-[#181614]/10 bg-[#ECE5D7]/75 px-6 py-3.5">
              <div className="flex items-center gap-2 text-xs font-medium text-[#181614]">
                <Truck size={16} weight="duotone" className="text-[#B84A27] shrink-0" />
                {remaining === 0 && subtotal > 0 ? (
                  <span>
                    <strong className="text-[#194D33]">Unlocked!</strong> Your bag
                    qualifies for Free U.S. Shipping.
                  </span>
                ) : (
                  <span>
                    Add <strong>${remaining.toFixed(2)}</strong> more for Free U.S.
                    Shipping
                  </span>
                )}
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#181614]/12">
                <motion.div
                  className="h-full w-full origin-left rounded-full bg-[#194D33]"
                  initial={false}
                  animate={{ scaleX: progressRatio }}
                  transition={springs.snappy}
                />
              </div>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#ECE5D7] text-[#524B42] mb-4">
                    <ShoppingBag size={28} weight="duotone" />
                  </div>
                  <p className="font-display text-xl font-semibold text-[#181614]">
                    Your bag is empty
                  </p>
                  <p className="mt-1.5 max-w-xs text-sm text-[#524B42]">
                    Add a ceramic mug, washed cotton cap, or signature tee to test
                    the storefront experience.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence mode="popLayout">
                    {items.map((item) => (
                      <motion.div
                        key={item.key}
                        layout
                        initial={{ opacity: 0, y: motionTokens.distance.sm }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: motionTokens.scale.subtle }}
                        transition={springs.snappy}
                        className="flex gap-3.5 rounded-2xl border border-[#181614]/10 bg-white p-3 shadow-xs"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-20 w-20 shrink-0 rounded-xl object-cover"
                        />
                        <div className="flex flex-1 flex-col justify-between min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h3 className="truncate font-display text-base font-semibold text-[#181614]">
                                {item.title}
                              </h3>
                              <p className="truncate text-xs text-[#7A7165]">
                                {item.variant}
                              </p>
                            </div>
                            <span className="font-mono text-sm font-semibold text-[#181614]">
                              ${(item.price * item.qty).toFixed(2)}
                            </span>
                          </div>

                          <div className="mt-2 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-lg border border-[#181614]/16 bg-[#F6F2EA]">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, -1)}
                                aria-label="Decrease quantity"
                                className="pressable p-1.5 text-[#181614]"
                              >
                                <Minus size={12} weight="bold" />
                              </button>
                              <span className="px-2.5 font-mono text-xs font-semibold">
                                {item.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, 1)}
                                aria-label="Increase quantity"
                                className="pressable p-1.5 text-[#181614]"
                              >
                                <Plus size={12} weight="bold" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemove(item.key)}
                              aria-label={`Remove ${item.title}`}
                              className="pressable inline-flex items-center gap-1 text-xs text-[#7A7165] hover:text-[#B84A27]"
                            >
                              <Trash size={14} />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-[#181614]/12 bg-[#F6F2EA] px-6 py-5 space-y-3.5">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-medium text-[#524B42]">
                  Estimated Subtotal
                </span>
                <span className="font-display text-2xl font-bold text-[#181614]">
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              <button
                type="button"
                disabled={items.length === 0}
                onClick={() => setCheckoutNotice(true)}
                className="pressable inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#B84A27] px-5 py-3.5 text-sm font-semibold text-[#FCF9F3] shadow-md hover:bg-[#9E3B1C] disabled:opacity-45 disabled:pointer-events-none"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={16} weight="bold" />
              </button>

              <AnimatePresence>
                {checkoutNotice && (
                  <motion.div
                    key="checkout-msg"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-start gap-2 rounded-xl border border-[#194D33]/25 bg-[#194D33]/10 p-3 text-xs text-[#194D33]"
                  >
                    <CheckCircle size={16} weight="fill" className="shrink-0 mt-0.5" />
                    <span>
                      Storefront preview verified. Ready to connect directly to
                      Shopify, Stripe Checkout, or Printful fulfillment on launch.
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

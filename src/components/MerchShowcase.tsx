"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Package, Plus, ShoppingBagOpen } from "@phosphor-icons/react";
import { MERCH_PRODUCTS, type MerchProduct } from "@/data/siteData";
import { motionTokens, springs } from "@/lib/motion-tokens";

type CategoryFilter = "all" | "cups" | "hats" | "shirts";

const FILTER_TABS: { id: CategoryFilter; label: string; count: number }[] = [
  { id: "all", label: "All Goods", count: 6 },
  { id: "cups", label: "Cups & Mugs", count: 2 },
  { id: "hats", label: "Hats & Caps", count: 2 },
  { id: "shirts", label: "T-Shirts", count: 2 },
];

export function MerchShowcase({
  onAddToCart,
  onAddBundle,
}: {
  onAddToCart: (product: MerchProduct, variant: string) => void;
  onAddBundle: () => void;
}) {
  const [activeTab, setActiveTab] = useState<CategoryFilter>("all");
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(() =>
    Object.fromEntries(MERCH_PRODUCTS.map((p) => [p.id, p.variants[0]]))
  );
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const reduce = useReducedMotion();

  const visibleProducts =
    activeTab === "all"
      ? MERCH_PRODUCTS
      : MERCH_PRODUCTS.filter((item) => item.category === activeTab);

  const handleAdd = (product: MerchProduct) => {
    const variant = selectedVariants[product.id] || product.variants[0];
    onAddToCart(product, variant);
    setJustAddedId(product.id);
    setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1100);
  };

  return (
    <div className="space-y-10">
      {/* Shared-element sliding category tabs (layoutId) */}
      <div
        role="tablist"
        aria-label="Filter Uncle Charles goods by category"
        className="flex flex-wrap w-full sm:w-fit max-w-full items-center gap-1.5 rounded-2xl border border-[#181614]/12 bg-[#ECE5D7]/80 p-1.5"
      >
        {FILTER_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`pressable relative rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors ${
                isActive ? "text-[#F6F2EA]" : "text-[#524B42] hover:text-[#181614]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId={reduce ? undefined : "activeMerchFilterPill"}
                  transition={springs.snappy}
                  className="absolute inset-0 rounded-xl bg-[#121C16] shadow-sm"
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <span>{tab.label}</span>
                <span
                  className={`font-mono text-[11px] ${
                    isActive ? "text-[#C7903B]" : "text-[#7A7165]"
                  }`}
                >
                  {tab.count}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Asymmetric 12-column Bento Product Showcase (avoids monotonous 3-equal-box grid) */}
      <motion.div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <AnimatePresence mode="popLayout">
          {visibleProducts.map((product, index) => {
            // In "all" view, give row rhythm: 7/5 on row 1, 5/7 on row 2, 6/6 on row 3
            const spanClass =
              activeTab !== "all"
                ? "md:col-span-6"
                : index === 0
                ? "md:col-span-7"
                : index === 1
                ? "md:col-span-5"
                : index === 2
                ? "md:col-span-5"
                : index === 3
                ? "md:col-span-7"
                : "md:col-span-6";

            const isWideCard =
              activeTab === "all" && (index === 0 || index === 3);
            const isAdded = justAddedId === product.id;

            return (
              <motion.article
                key={product.id}
                initial={
                  reduce
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        scale: motionTokens.scale.subtle,
                        y: motionTokens.distance.sm,
                      }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  reduce
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        scale: motionTokens.scale.subtle,
                        y: motionTokens.distance.xs,
                      }
                }
                transition={{
                  duration: motionTokens.duration.normal,
                  ease: motionTokens.easing.snappyOut,
                }}
                className={`${spanClass} atelier-card hover-lift overflow-hidden rounded-3xl p-3 sm:p-4 flex flex-col ${
                  isWideCard ? "lg:flex-row lg:items-stretch gap-5" : "gap-4"
                }`}
              >
                {/* Product Photography Frame */}
                <div
                  className={`relative overflow-hidden rounded-2xl bg-[#E5DDD0] ${
                    isWideCard
                      ? "aspect-[16/11] lg:aspect-auto lg:w-[48%] shrink-0"
                      : "aspect-[16/11]"
                  }`}
                >
                  <span className="absolute top-3 left-3 z-10 rounded-full bg-[#121C16]/90 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F6F2EA] backdrop-blur-sm">
                    {product.badge}
                  </span>
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                  />
                </div>

                {/* Product Details & Controls */}
                <div className="flex flex-1 flex-col justify-between p-1 sm:p-2">
                  <div className="space-y-2">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7A7165]">
                        {product.categoryLabel}
                      </span>
                      <span className="font-display text-2xl font-semibold text-[#B84A27]">
                        ${product.price}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#181614] leading-snug">
                      {product.title}
                    </h3>

                    <p className="text-sm text-[#524B42] leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#181614]/10 flex flex-col sm:flex-row gap-2.5">
                    <label htmlFor={`variant-${product.id}`} className="sr-only">
                      Choose option for {product.title}
                    </label>
                    <select
                      id={`variant-${product.id}`}
                      value={selectedVariants[product.id]}
                      onChange={(e) =>
                        setSelectedVariants((prev) => ({
                          ...prev,
                          [product.id]: e.target.value,
                        }))
                      }
                      className="w-full sm:w-auto min-w-0 flex-1 rounded-xl border border-[#181614]/18 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#181614] focus:border-[#121C16] focus:outline-none"
                    >
                      {product.variants.map((v) => (
                        <option key={v} value={v}>
                          {v}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={() => handleAdd(product)}
                      className={`pressable inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#FCF9F3] shadow-sm ${
                        isAdded
                          ? "bg-[#194D33]"
                          : "bg-[#B84A27] hover:bg-[#9E3B1C]"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check size={16} weight="bold" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus size={16} weight="bold" />
                          <span>Add to Bag</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* 3-Piece Starter Bundle Strip */}
      <div className="atelier-card-brass rounded-3xl p-6 sm:p-8 text-[#F6F2EA] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#C7903B]">
            <Package size={16} weight="duotone" />
            <span>Reader Starter Pack • Save $8 + Free U.S. Shipping</span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
            The “Morning Chapter” Trio: Ceramic Mug + Dad Cap + Signature Tee
          </h3>
          <p className="text-sm sm:text-base text-[#C9C1B2] leading-relaxed">
            Bundle all three everyday staples for{" "}
            <strong className="text-[#F6F2EA]">$74</strong> (regularly $82) and
            unlock complimentary U.S. shipping automatically.
          </p>
        </div>

        <button
          type="button"
          onClick={onAddBundle}
          className="pressable inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-[#C7903B] px-6 py-4 text-sm font-semibold text-[#121C16] shadow-lg hover:bg-[#D8A24C]"
        >
          <ShoppingBagOpen size={18} weight="bold" />
          <span>Add 3-Piece Bundle ($74)</span>
        </button>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  MagnifyingGlass,
  NewspaperClipping,
  Notebook,
  Sparkle,
} from "@phosphor-icons/react";
import { BLOG_DISPATCHES, type BlogDispatch } from "@/data/siteData";
import { motionTokens, springs } from "@/lib/motion-tokens";
import { Reveal } from "@/components/MotionPrimitives";
import { useSiteShell } from "@/components/SiteShell";

type CategoryTab = "All" | BlogDispatch["category"];

const CATEGORIES: CategoryTab[] = [
  "All",
  "Decision Making",
  "Momentum & Craft",
  "Reader Mailbag",
  "Everyday Habits",
];

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function BlogPageClient() {
  const reduce = useReducedMotion();
  const { showToast } = useSiteShell();

  const [activeCategory, setActiveCategory] = useState<CategoryTab>("All");
  const [query, setQuery] = useState("");

  const [subEmail, setSubEmail] = useState("");
  const [subStatus, setSubStatus] = useState<{
    type: "idle" | "error" | "success";
    msg: string;
  }>({ type: "idle", msg: "" });

  const leadPost = BLOG_DISPATCHES[0];

  const filteredPosts = BLOG_DISPATCHES.filter((post) => {
    const matchesCat =
      activeCategory === "All" || post.category === activeCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(subEmail)) {
      setSubStatus({
        type: "error",
        msg: "Please enter a valid email address.",
      });
      return;
    }
    setSubStatus({
      type: "success",
      msg: `Subscribed (${subEmail.trim()})! Watch your inbox every Tuesday morning.`,
    });
    showToast("Subscribed to The Tuesday Porch Letter!");
    setSubEmail("");
  };

  return (
    <>
      {/* ===================================================================
          BLOG HEADER & FEATURED LEAD DISPATCH
         =================================================================== */}
      <section className="py-16 sm:py-24 border-b border-[#181614]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-4">
            <Reveal distance={motionTokens.distance.sm}>
              <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-[#181614]/14 bg-[#ECE5D7]/85 px-4 py-1.5 font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.15em] text-[#181614]">
                <Sparkle size={14} weight="fill" className="text-[#B84A27]" />
                <span>The Porch Blog • Dispatches from Charles Geer</span>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="font-display text-3xl sm:text-5xl xl:text-[3.5rem] font-semibold tracking-tight leading-[1.07] text-[#181614]">
                Plain-English field notes for
                <span className="italic font-medium text-[#B84A27]">
                  {" "}
                  everyday decisions.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="text-base sm:text-lg text-[#524B42] leading-relaxed">
                Short essays, practical frameworks from the books, and anonymous{" "}
                <em>Ask Uncle Charles</em> reader letters published every week.
              </p>
            </Reveal>
          </div>

          {/* Lead Dispatch Card (Asymmetric 6/6 Split) */}
          <Reveal delay={0.14}>
            <article className="atelier-card hover-lift overflow-hidden rounded-[30px] p-4 sm:p-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                <Link
                  href={`/blog/${leadPost.slug}`}
                  className="min-w-0 lg:col-span-6 block overflow-hidden rounded-2xl aspect-[16/10] bg-[#181614]"
                >
                  <img
                    src={leadPost.coverImage}
                    alt={leadPost.coverAlt}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                  />
                </Link>

                <div className="min-w-0 lg:col-span-6 space-y-4 p-1 sm:p-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#7A7165]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#B84A27]">
                      <NewspaperClipping size={16} weight="duotone" />
                      Featured • {leadPost.issue} • {leadPost.category}
                    </span>
                    <span>{leadPost.readTime}</span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#181614] leading-tight">
                    <Link
                      href={`/blog/${leadPost.slug}`}
                      className="hover:text-[#B84A27] transition-colors"
                    >
                      {leadPost.title}
                    </Link>
                  </h2>

                  <p className="text-sm sm:text-base text-[#524B42] leading-relaxed">
                    {leadPost.excerpt}
                  </p>

                  <div className="rounded-2xl border-l-4 border-[#C7903B] bg-[#ECE5D7]/65 px-4 py-3 font-display text-sm italic text-[#181614]">
                    “{leadPost.takeawayRule}”
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-xs text-[#7A7165]">
                      {leadPost.pairedLabel}
                    </span>
                    <Link
                      href={`/blog/${leadPost.slug}`}
                      className="pressable inline-flex items-center gap-2 rounded-full bg-[#121C16] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#F6F2EA] hover:bg-[#1E2E24]"
                    >
                      <span>Read Full Article</span>
                      <ArrowRight size={15} weight="bold" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* ===================================================================
          FILTERABLE DISPATCH ARCHIVE
         =================================================================== */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Category Tabs + Search Input */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter blog dispatches by topic"
              className="flex flex-wrap w-full lg:w-fit items-center gap-1.5 rounded-2xl border border-[#181614]/12 bg-[#ECE5D7]/80 p-1.5"
            >
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat)}
                    className={`pressable relative rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                      active
                        ? "text-[#F6F2EA]"
                        : "text-[#524B42] hover:text-[#181614]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={reduce ? undefined : "blogCategoryFilterPill"}
                        transition={springs.snappy}
                        className="absolute inset-0 rounded-xl bg-[#121C16]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <MagnifyingGlass
                size={16}
                weight="bold"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7A7165]"
              />
              <label htmlFor="blog-search" className="sr-only">
                Search dispatches
              </label>
              <input
                id="blog-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full rounded-xl border border-[#181614]/18 bg-white pl-9 pr-4 py-2.5 text-sm text-[#181614] placeholder:text-[#7A7165] focus:border-[#121C16] focus:outline-none"
              />
            </div>
          </div>

          {/* Filtered Articles Grid or Empty State */}
          {filteredPosts.length === 0 ? (
            <div className="atelier-card rounded-3xl p-12 text-center space-y-3">
              <p className="font-display text-2xl font-semibold text-[#181614]">
                No dispatches matched “{query}”
              </p>
              <p className="text-sm text-[#524B42]">
                Try clearing the search filter or browsing all Porch Blog
                categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("All");
                  setQuery("");
                }}
                className="pressable mt-2 inline-flex items-center gap-2 rounded-full bg-[#121C16] px-5 py-2.5 text-xs font-semibold text-[#F6F2EA]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredPosts.map((post) => (
                  <motion.article
                    key={post.id}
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
                        : { opacity: 0, scale: motionTokens.scale.subtle }
                    }
                    transition={{
                      duration: motionTokens.duration.normal,
                      ease: motionTokens.easing.snappyOut,
                    }}
                    className="atelier-card hover-lift overflow-hidden rounded-3xl p-4 sm:p-5 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-4">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="block overflow-hidden rounded-2xl aspect-[16/9] bg-[#181614]"
                      >
                        <img
                          src={post.coverImage}
                          alt={post.coverAlt}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                        />
                      </Link>

                      <div className="space-y-2 px-1">
                        <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7A7165]">
                          <span className="font-semibold text-[#B84A27]">
                            {post.issue} • {post.category}
                          </span>
                          <span>{post.readTime}</span>
                        </div>

                        <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#181614] leading-snug">
                          <Link
                            href={`/blog/${post.slug}`}
                            className="hover:text-[#B84A27] transition-colors"
                          >
                            {post.title}
                          </Link>
                        </h3>

                        <p className="text-sm text-[#524B42] leading-relaxed">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="px-1 pt-4 border-t border-[#181614]/10 flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] text-[#7A7165]">
                        {post.pairedLabel}
                      </span>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="pressable inline-flex items-center gap-1.5 text-xs font-semibold text-[#B84A27]"
                      >
                        <span>Read Article</span>
                        <ArrowRight size={14} weight="bold" />
                      </Link>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          )}

          {/* Tuesday Porch Letter Signup */}
          <Reveal id="newsletter" className="pt-4">
            <div className="atelier-card-dark rounded-3xl p-6 sm:p-10 text-[#F6F2EA]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="min-w-0 lg:col-span-7 space-y-2">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#C7903B]">
                    <Notebook size={16} weight="duotone" />
                    <span>Free Weekly Email</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                    Get Charles Geer’s Tuesday Porch Letter in your inbox.
                  </h2>
                  <p className="text-sm text-[#C9C1B2] max-w-xl">
                    Every new article delivered straight to you—along with
                    Chapter One free, upcoming book launch alerts, and early
                    coaching invitations.
                  </p>
                </div>

                <div className="min-w-0 lg:col-span-5">
                  <form
                    onSubmit={handleSubscribe}
                    noValidate
                    className="flex flex-col sm:flex-row gap-2.5"
                  >
                    <label htmlFor="blog-archive-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="blog-archive-email"
                      type="email"
                      value={subEmail}
                      onChange={(e) => setSubEmail(e.target.value)}
                      placeholder="Your best email address..."
                      className="min-w-0 flex-1 rounded-xl border border-[#F6F2EA]/20 bg-white px-4 py-3.5 text-sm text-[#181614] placeholder:text-[#7A7165] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="pressable shrink-0 rounded-xl bg-[#B84A27] px-6 py-3.5 text-sm font-semibold text-[#FCF9F3] hover:bg-[#9E3B1C]"
                    >
                      Subscribe
                    </button>
                  </form>
                  {subStatus.msg && (
                    <p
                      role="status"
                      aria-live="polite"
                      className={`mt-2 text-xs font-semibold ${
                        subStatus.type === "error"
                          ? "text-[#FF9E80]"
                          : "text-[#7FE09E]"
                      }`}
                    >
                      {subStatus.msg}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

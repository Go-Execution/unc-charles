"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BellRinging,
  BookBookmark,
  BookOpenText,
  CaretDown,
  CheckCircle,
  Package,
  Sparkle,
} from "@phosphor-icons/react";
import {
  BOOK_EDITIONS,
  BOOK_ONE_CHAPTERS,
  CLIENT_INFO,
  UPCOMING_BOOKS,
} from "@/data/siteData";
import { motionTokens, springs } from "@/lib/motion-tokens";
import {
  MouseTiltFrame,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { useSiteShell } from "@/components/SiteShell";

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function BooksPageClient() {
  const reduce = useReducedMotion();
  const { openChapterModal, showToast } = useSiteShell();

  const [selectedEditionId, setSelectedEditionId] = useState<string>(
    BOOK_EDITIONS[0].id
  );
  const activeEdition =
    BOOK_EDITIONS.find((e) => e.id === selectedEditionId) || BOOK_EDITIONS[0];

  const [openChapterIndex, setOpenChapterIndex] = useState<number>(0);

  // Upcoming volumes launch alert state
  const [alertEmail, setAlertEmail] = useState("");
  const [alertChoice, setAlertChoice] = useState("Both Volumes II & III");
  const [alertStatus, setAlertStatus] = useState<{
    type: "idle" | "error" | "success";
    msg: string;
  }>({ type: "idle", msg: "" });

  const handleAlertSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(alertEmail)) {
      setAlertStatus({
        type: "error",
        msg: "Please enter a valid email address for release notifications.",
      });
      return;
    }
    setAlertStatus({
      type: "success",
      msg: `Release alert saved for ${alertChoice} (${alertEmail.trim()})!`,
    });
    showToast(`Launch alert confirmed for ${alertChoice}`);
    setAlertEmail("");
  };

  return (
    <>
      {/* ===================================================================
          BOOKS HERO: FLAGSHIP AMAZON EDITION
         =================================================================== */}
      <section className="bg-[#121C16] py-16 sm:py-24 text-[#F6F2EA] border-b border-[#C7903B]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left 7 Cols */}
            <div className="min-w-0 lg:col-span-7 space-y-6">
              <Reveal distance={motionTokens.distance.sm}>
                <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-[#C7903B]/45 bg-[#C7903B]/14 px-4 py-1.5 font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.15em] text-[#F1C980]">
                  <Sparkle size={14} weight="fill" />
                  <span>The Publishing Ledger • Written by Charles Geer</span>
                </div>
              </Reveal>

              <Reveal delay={0.06}>
                <h1 className="font-display text-3xl sm:text-5xl xl:text-[3.5rem] font-semibold tracking-tight leading-[1.07] break-words">
                  Uncle Charles Can Help:
                  <span className="mt-1 block italic font-medium text-[#C7903B]">
                    Practical Wisdom for Everyday Decisions
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={0.12}>
                <p className="max-w-[60ch] text-base sm:text-lg text-[#C9C1B2] leading-relaxed">
                  Out now on Amazon. Charles Geer distills decades of lived
                  perspective, plain-English decision habits, and steady
                  kitchen-table frameworks into chapters short enough to finish
                  over morning coffee—and sharp enough to use before noon.
                </p>
              </Reveal>

              {/* Format Picker */}
              <Reveal delay={0.16}>
                <div
                  role="radiogroup"
                  aria-label="Choose Amazon edition format"
                  className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1"
                >
                  {BOOK_EDITIONS.map((edition) => {
                    const active = edition.id === activeEdition.id;
                    return (
                      <button
                        key={edition.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setSelectedEditionId(edition.id)}
                        className="pressable relative rounded-2xl border border-[#F6F2EA]/14 bg-[#F6F2EA]/[0.04] p-4 text-left transition-colors hover:border-[#C7903B]/50"
                      >
                        {active && (
                          <motion.span
                            layoutId={reduce ? undefined : "booksPageEditionPill"}
                            transition={springs.snappy}
                            className="absolute inset-0 rounded-2xl border-2 border-[#C7903B] bg-[#C7903B]/14"
                          />
                        )}
                        <span className="relative z-10 block text-xs font-medium text-[#C9C1B2]">
                          {edition.label}
                        </span>
                        <span className="relative z-10 mt-1 block font-display text-2xl font-bold text-[#F6F2EA]">
                          {edition.price}
                        </span>
                        <span className="relative z-10 mt-1 block font-mono text-[10px] text-[#C7903B]">
                          {edition.detail}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-2">
                  <a
                    href={CLIENT_INFO.amazonUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pressable inline-flex items-center justify-center gap-2.5 rounded-full bg-[#B84A27] px-7 py-4 text-sm font-semibold text-[#FCF9F3] shadow-lg hover:bg-[#9E3B1C]"
                  >
                    <span>
                      Order {activeEdition.label} ({activeEdition.price})
                    </span>
                    <ArrowUpRight size={17} weight="bold" className="shrink-0" />
                  </a>

                  <button
                    type="button"
                    onClick={openChapterModal}
                    className="pressable inline-flex items-center justify-center gap-2 rounded-full border border-[#F6F2EA]/25 bg-transparent px-6 py-4 text-sm font-semibold text-[#F6F2EA] hover:border-[#F6F2EA]/60 hover:bg-[#F6F2EA]/6"
                  >
                    <BookOpenText size={17} weight="duotone" className="text-[#C7903B]" />
                    <span>Read Chapter 1 Free</span>
                  </button>
                </div>
              </Reveal>
            </div>

            {/* Right 5 Cols: 3D Tilt Photography Frame */}
            <div className="min-w-0 lg:col-span-5">
              <Reveal delay={0.14} className="mx-auto w-full max-w-[450px] lg:ml-auto lg:mr-0">
                <MouseTiltFrame>
                  <div className="atelier-card-brass overflow-hidden rounded-[28px] p-3">
                    <div className="relative aspect-[4/4.6] overflow-hidden rounded-[20px] bg-[#0B120E]">
                      <img
                        src="/images/book-hero.jpg"
                        alt="Fanned cream pages of Uncle Charles Can Help hardcover book"
                        className="h-full w-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0D1510]/92 via-[#0D1510]/20 to-transparent"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="rounded-full border border-[#C7903B]/50 bg-[#121C16]/85 px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F1C980] backdrop-blur-md">
                          Volume I • Live on Amazon
                        </span>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-[#F6F2EA]/14 bg-[#121C16]/85 p-4 backdrop-blur-md">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C7903B]">
                          First Edition • Charles Geer
                        </p>
                        <p className="mt-1 font-display text-lg font-semibold text-[#F6F2EA]">
                          6 Core Frameworks &amp; Kitchen-Table Exercises
                        </p>
                      </div>
                    </div>
                  </div>
                </MouseTiltFrame>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          INSIDE BOOK ONE: INTERACTIVE CHAPTER-BY-CHAPTER GUIDE
         =================================================================== */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <Reveal className="min-w-0 lg:col-span-5 lg:sticky lg:top-28 space-y-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#B84A27]">
                Inside Volume I
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.1] text-[#181614]">
                What you will find inside the pages.
              </h2>
              <p className="text-sm sm:text-base text-[#524B42] leading-relaxed">
                Every chapter closes with a single plain-English reflection
                question you can talk over with a spouse, friend, or notebook
                before starting your day.
              </p>

              <div className="atelier-card rounded-3xl p-5 space-y-3">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#121C16]">
                  <BookBookmark size={16} weight="duotone" className="text-[#B84A27]" />
                  <span>Try Before You Order</span>
                </div>
                <p className="text-sm text-[#524B42]">
                  Read the opening excerpt of Chapter One right inside your
                  browser—no login required.
                </p>
                <button
                  type="button"
                  onClick={openChapterModal}
                  className="pressable inline-flex items-center gap-2 rounded-xl bg-[#121C16] px-4 py-2.5 text-xs font-semibold text-[#F6F2EA] hover:bg-[#1C2C22]"
                >
                  <span>Open Chapter 1 Reader</span>
                  <ArrowRight size={14} weight="bold" />
                </button>
              </div>
            </Reveal>

            <div className="min-w-0 lg:col-span-7 space-y-3.5">
              {BOOK_ONE_CHAPTERS.map((chap, idx) => {
                const isOpen = openChapterIndex === idx;
                return (
                  <Reveal key={chap.number} delay={idx * 0.04}>
                    <div className="atelier-card overflow-hidden rounded-2xl">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenChapterIndex((curr) => (curr === idx ? -1 : idx))
                        }
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left"
                      >
                        <div className="min-w-0">
                          <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B84A27]">
                            {chap.number}
                          </span>
                          <span className="mt-0.5 block font-display text-lg sm:text-xl font-semibold text-[#181614]">
                            {chap.title}
                          </span>
                        </div>
                        <CaretDown
                          size={18}
                          weight="bold"
                          className={`shrink-0 text-[#524B42] transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-[#B84A27]" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key="content"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: motionTokens.duration.fast }}
                            className="border-t border-[#181614]/10 px-5 py-4 sm:px-6 sm:pb-5 space-y-3"
                          >
                            <p className="text-sm text-[#524B42] leading-relaxed">
                              {chap.summary}
                            </p>
                            <div className="rounded-xl bg-[#ECE5D7]/70 px-4 py-2.5 font-display text-xs sm:text-sm italic text-[#181614]">
                              Key Prompt: “{chap.keyQuestion}”
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          UPCOMING VOLUMES II & III + DEDICATED LAUNCH ALERT FORM
         =================================================================== */}
      <section
        id="upcoming"
        className="border-y border-[#181614]/10 bg-[#ECE5D7]/70 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#B84A27]">
                Coming Down the Road
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.08] text-[#181614] max-w-2xl">
                Two follow-up volumes currently in development.
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base text-[#524B42] leading-relaxed">
              Charles Geer is expanding the <em>Uncle Charles Can Help</em>{" "}
              series with two upcoming releases. Reserve launch-day notification
              below.
            </p>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {UPCOMING_BOOKS.map((book) => (
              <StaggerItem
                key={book.volume}
                className="atelier-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span className="rounded-full bg-[#121C16] px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#C7903B]">
                      {book.volume} • {book.status}
                    </span>
                    <span className="text-[#7A7165]">{book.eta}</span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#181614]">
                    {book.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#524B42] leading-relaxed">
                    {book.summary}
                  </p>

                  <ul className="space-y-2 pt-2 border-t border-[#181614]/10 text-xs sm:text-sm text-[#181614]">
                    {book.focusPoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle
                          size={16}
                          weight="fill"
                          className="mt-0.5 shrink-0 text-[#194D33]"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setAlertChoice(`${book.volume}: ${book.title}`);
                    document
                      .getElementById("book-alert-email")
                      ?.scrollIntoView({ behavior: "smooth", block: "center" });
                    setTimeout(
                      () => document.getElementById("book-alert-email")?.focus(),
                      380
                    );
                  }}
                  className="pressable inline-flex self-start items-center gap-2 rounded-xl border border-[#181614]/20 bg-[#F6F2EA] px-4 py-2.5 text-xs font-semibold text-[#181614] hover:border-[#B84A27] hover:text-[#B84A27]"
                >
                  <BellRinging size={15} weight="duotone" className="text-[#B84A27]" />
                  <span>Select {book.volume} for Release Alert</span>
                </button>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* Release Alert Signup Strip */}
          <Reveal className="atelier-card-dark rounded-3xl p-6 sm:p-9 text-[#F6F2EA]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="min-w-0 lg:col-span-6 space-y-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C7903B]">
                  First-Edition Launch List
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold">
                  Get notified the morning Volumes II &amp; III hit Amazon.
                </h3>
                <p className="text-sm text-[#C9C1B2]">
                  Currently selected:{" "}
                  <strong className="text-[#F1C980]">{alertChoice}</strong>
                </p>
              </div>

              <div className="min-w-0 lg:col-span-6">
                <form
                  onSubmit={handleAlertSubmit}
                  noValidate
                  className="flex flex-col sm:flex-row gap-2.5"
                >
                  <label htmlFor="book-alert-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="book-alert-email"
                    type="email"
                    value={alertEmail}
                    onChange={(e) => setAlertEmail(e.target.value)}
                    placeholder="Enter your email for book alerts..."
                    className="min-w-0 flex-1 rounded-xl border border-[#F6F2EA]/20 bg-white px-4 py-3.5 text-sm text-[#181614] placeholder:text-[#7A7165] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="pressable shrink-0 rounded-xl bg-[#B84A27] px-6 py-3.5 text-sm font-semibold text-[#FCF9F3] hover:bg-[#9E3B1C]"
                  >
                    Reserve Launch Alert
                  </button>
                </form>
                {alertStatus.msg && (
                  <p
                    role="status"
                    aria-live="polite"
                    className={`mt-2 text-xs font-semibold ${
                      alertStatus.type === "error"
                        ? "text-[#FF9E80]"
                        : "text-[#7FE09E]"
                    }`}
                  >
                    {alertStatus.msg}
                  </p>
                )}
              </div>
            </div>
          </Reveal>

          {/* Bulk / Team / Book-Club Callout */}
          <Reveal className="atelier-card rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-[#B84A27]">
                <Package size={16} weight="duotone" />
                <span>Bulk &amp; Group Orders</span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#181614]">
                Ordering 10+ copies for a team, book club, or family event?
              </h3>
              <p className="text-sm text-[#524B42]">
                Reach out directly to Charles Geer for bulk paperback requests,
                signed bookplates, or live Q&amp;A appearances with your group.
              </p>
            </div>

            <Link
              href="/contact"
              className="pressable inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#121C16] px-6 py-3.5 text-sm font-semibold text-[#F6F2EA] hover:bg-[#1D2D23]"
            >
              <span>Request Bulk Order Info</span>
              <ArrowRight size={15} weight="bold" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

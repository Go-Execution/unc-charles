"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BellRinging,
  BookBookmark,
  BookOpenText,
  Compass,
  EnvelopeSimple,
  GraduationCap,
  NewspaperClipping,
  Notebook,
  PhoneCall,
  Quotes,
  SealCheck,
  Sparkle,
  UsersThree,
} from "@phosphor-icons/react";
import {
  BLOG_DISPATCHES,
  BOOK_EDITIONS,
  CLIENT_INFO,
  COACHING_TRACKS,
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

export function HomeClient() {
  const reduce = useReducedMotion();
  const heroEmailRef = useRef<HTMLInputElement>(null);
  const { openChapterModal, openBlogModal, showToast } = useSiteShell();

  // Book Edition Switcher State
  const [selectedEditionId, setSelectedEditionId] = useState<string>(
    BOOK_EDITIONS[0].id
  );
  const activeEdition =
    BOOK_EDITIONS.find((e) => e.id === selectedEditionId) || BOOK_EDITIONS[0];

  // Forms State
  const [heroEmail, setHeroEmail] = useState("");
  const [heroStatus, setHeroStatus] = useState<{
    type: "idle" | "error" | "success";
    msg: string;
  }>({
    type: "idle",
    msg: "Free Chapter 1 excerpt + Tuesday Porch Letter. Unsubscribe anytime.",
  });

  const [blogEmail, setBlogEmail] = useState("");
  const [blogSubStatus, setBlogSubStatus] = useState<{
    type: "idle" | "error" | "success";
    msg: string;
  }>({ type: "idle", msg: "" });

  const [waitlistName, setWaitlistName] = useState("");
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [waitlistTopics, setWaitlistTopics] = useState<string[]>([
    "Self-Paced Playbook Course",
  ]);
  const [waitlistStatus, setWaitlistStatus] = useState<{
    type: "idle" | "error" | "success";
    msg: string;
  }>({ type: "idle", msg: "" });

  const focusHeroSubscribe = () => {
    heroEmailRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => heroEmailRef.current?.focus(), 420);
  };

  const toggleWaitlistTopic = (topic: string) => {
    setWaitlistTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(heroEmail)) {
      setHeroStatus({
        type: "error",
        msg: "Please enter a valid email address so Uncle Charles can send Chapter 1.",
      });
      return;
    }
    setHeroStatus({
      type: "success",
      msg: `You're on the Reader List (${heroEmail.trim()})! Opening Chapter One preview...`,
    });
    setHeroEmail("");
    setTimeout(() => openChapterModal(), 420);
  };

  const handleBlogSubSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(blogEmail)) {
      setBlogSubStatus({
        type: "error",
        msg: "Please enter a valid email address.",
      });
      return;
    }
    setBlogSubStatus({
      type: "success",
      msg: `Subscribed (${blogEmail.trim()})! Watch your inbox on Tuesdays for new dispatches.`,
    });
    showToast("Subscribed to The Tuesday Porch Letter!");
    setBlogEmail("");
  };

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waitlistName.trim() || !isValidEmail(waitlistEmail)) {
      setWaitlistStatus({
        type: "error",
        msg: "Please add your first name and a valid email address.",
      });
      return;
    }
    setWaitlistStatus({
      type: "success",
      msg: `Spot reserved, ${waitlistName.trim()}! Your 25% Founding Reader credit is saved.`,
    });
    showToast("Joined Founding Reader Waitlist!");
    setWaitlistName("");
    setWaitlistEmail("");
  };

  return (
    <>
      {/* =================================================================
          HERO: ASYMMETRIC ATELIER + PERFORATED READER TICKET
         ================================================================= */}
      <section
        id="home"
        aria-label="Introduction"
        className="relative flex min-h-[calc(100dvh-110px)] items-center py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left 7 Columns: Editorial Positioning & CTAs */}
            <div className="min-w-0 lg:col-span-7 space-y-7">
              <Reveal distance={motionTokens.distance.sm}>
                <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-2xl sm:rounded-full border border-[#181614]/14 bg-[#ECE5D7]/80 px-3.5 sm:px-4 py-1.5 font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#181614]">
                  <Sparkle size={14} weight="fill" className="shrink-0 text-[#B84A27]" />
                  <span>Author Charles Geer • Books, Dispatches &amp; Mentorship</span>
                </div>
              </Reveal>

              <Reveal delay={0.06}>
                <h1 className="font-display text-[2.15rem] sm:text-5xl xl:text-[3.85rem] font-semibold tracking-tight leading-[1.06] text-[#181614] break-words">
                  Plain-spoken wisdom when life gets tangled&mdash;
                  <span className="mt-1 block italic font-medium text-[#B84A27]">
                    because Uncle Charles can help.
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={0.12}>
                <p className="max-w-[58ch] text-base sm:text-lg text-[#524B42] leading-relaxed">
                  Home to <strong className="text-[#181614]">Charles Geer’s</strong>{" "}
                  published book on Amazon, two upcoming follow-up volumes, and
                  weekly plain-English field notes—with practical self-paced
                  courses and 1-on-1 coaching on the horizon.
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5 pt-1">
                  <Link
                    href="/books"
                    className="pressable inline-flex items-center justify-center gap-2.5 rounded-full bg-[#B84A27] px-6 sm:px-7 py-3.5 sm:py-4 text-sm font-semibold text-[#FCF9F3] shadow-[0_14px_32px_-10px_rgba(184,74,39,0.55)] hover:bg-[#9E3B1C]"
                  >
                    <span>Explore Books &amp; Chapters</span>
                    <ArrowRight size={17} weight="bold" className="shrink-0" />
                  </Link>

                  <button
                    type="button"
                    onClick={openChapterModal}
                    className="pressable inline-flex items-center justify-center gap-2 rounded-full border border-[#181614]/22 bg-[#FCFAF5] px-6 py-3.5 sm:py-4 text-sm font-semibold text-[#181614] hover:border-[#181614]/45"
                  >
                    <BookOpenText
                      size={17}
                      weight="duotone"
                      className="shrink-0 text-[#B84A27]"
                    />
                    <span>Read Chapter 1 Free</span>
                  </button>

                  <Link
                    href="/coaching"
                    className="pressable inline-flex items-center justify-center sm:justify-start gap-1.5 px-2 py-2 text-sm font-semibold text-[#121C16] underline decoration-[#C7903B] decoration-2 underline-offset-4 hover:text-[#B84A27]"
                  >
                    <span>Courses &amp; Coaching</span>
                    <ArrowRight size={15} weight="bold" />
                  </Link>
                </div>
              </Reveal>

              {/* Architectural Proof Strip */}
              <Reveal delay={0.24}>
                <dl className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-6 border-t border-[#181614]/14">
                  <div>
                    <dt className="font-display text-xl font-semibold text-[#181614]">
                      Book 01 Live
                    </dt>
                    <dd className="mt-0.5 text-xs sm:text-sm text-[#524B42]">
                      Selling now on Amazon + 2 sequels in pipeline
                    </dd>
                  </div>
                  <div>
                    <dt className="font-display text-xl font-semibold text-[#181614]">
                      Porch Dispatches
                    </dt>
                    <dd className="mt-0.5 text-xs sm:text-sm text-[#524B42]">
                      Weekly practical stories &amp; reader Q&amp;A letters
                    </dd>
                  </div>
                  <div>
                    <dt className="font-display text-xl font-semibold text-[#181614]">
                      Next Horizon
                    </dt>
                    <dd className="mt-0.5 text-xs sm:text-sm text-[#524B42]">
                      Self-paced playbooks &amp; 1-on-1 coaching waitlist
                    </dd>
                  </div>
                </dl>
              </Reveal>
            </div>

            {/* Right 5 Columns: Real Photography Book Stage + Perforated Lead Ticket */}
            <div className="min-w-0 lg:col-span-5">
              <Reveal delay={0.14} className="mx-auto w-full max-w-[470px] lg:ml-auto lg:mr-0">
                <MouseTiltFrame>
                  <div className="atelier-card overflow-hidden rounded-[28px] p-2.5">
                    <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[22px] bg-[#181614]">
                      <img
                        src="/images/book-open.jpg"
                        alt="Morning coffee ceramic mug beside an open hardcover book in warm window sunlight"
                        className="h-full w-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#121C16]/88 via-[#121C16]/20 to-transparent"
                      />

                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                        <span className="rounded-full border border-[#C7903B]/50 bg-[#121C16]/85 px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F6F2EA] backdrop-blur-md">
                          Available Now on Amazon
                        </span>
                        <span className="rounded-full bg-[#FCFAF5]/90 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#181614]">
                          Vol. I
                        </span>
                      </div>

                      <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-[#F6F2EA]/16 bg-[#121C16]/82 p-4 text-[#F6F2EA] backdrop-blur-md">
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C7903B]">
                          Flagship Release • Charles Geer
                        </p>
                        <p className="mt-1 font-display text-xl font-semibold leading-snug">
                          Uncle Charles Can Help
                        </p>
                        <p className="mt-0.5 text-xs text-[#C9C1B2]">
                          Paperback, Hardcover &amp; Kindle Editions
                        </p>
                      </div>
                    </div>
                  </div>
                </MouseTiltFrame>

                {/* Perforated Tear-Off Reader Pass Ticket */}
                <aside
                  aria-labelledby="reader-pass-heading"
                  className="reader-ticket relative z-10 mx-0 sm:mx-4 -mt-5 sm:-mt-6 rounded-2xl p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]">
                    <span className="text-[#524B42]">Reader Pass • No. 001</span>
                    <span className="text-[#B84A27]">Free Instant Access</span>
                  </div>

                  <h2
                    id="reader-pass-heading"
                    className="mt-1.5 font-display text-xl font-semibold text-[#181614] leading-snug"
                  >
                    Get Chapter 1 + The Weekly Porch Letter
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-[#524B42]">
                    First word on Books 2 &amp; 3, weekly practical dispatches,
                    and early coaching seats.
                  </p>

                  <div className="ticket-divider my-4" aria-hidden="true" />

                  <form onSubmit={handleHeroSubmit} noValidate className="space-y-2">
                    <label htmlFor="hero-lead-email" className="sr-only">
                      Email address
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        ref={heroEmailRef}
                        id="hero-lead-email"
                        type="email"
                        value={heroEmail}
                        onChange={(e) => setHeroEmail(e.target.value)}
                        placeholder="Enter your best email..."
                        autoComplete="email"
                        className="min-w-0 flex-1 rounded-xl border border-[#181614]/22 bg-white px-3.5 py-2.5 text-sm text-[#181614] placeholder:text-[#7A7165] focus:border-[#121C16] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="pressable shrink-0 rounded-xl bg-[#121C16] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#F6F2EA] hover:bg-[#1C2C22]"
                      >
                        Send Chapter 1
                      </button>
                    </div>
                    <p
                      role="status"
                      aria-live="polite"
                      className={`text-xs ${
                        heroStatus.type === "error"
                          ? "font-semibold text-[#B84A27]"
                          : heroStatus.type === "success"
                          ? "font-semibold text-[#194D33]"
                          : "text-[#7A7165]"
                      }`}
                    >
                      {heroStatus.msg}
                    </p>
                  </form>
                </aside>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 01: THE PUBLISHING LEDGER (AMAZON BOOK + UPCOMING SERIES)
         ================================================================= */}
      <section
        id="books"
        className="bg-[#121C16] py-20 sm:py-28 text-[#F6F2EA] border-y border-[#C7903B]/25"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#C7903B]">
                01 / The Publishing Ledger
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.08] max-w-2xl">
                Start with Book One on Amazon&mdash;and preview what is coming
                off the press next.
              </h2>
            </div>
            <Link
              href="/books"
              className="pressable inline-flex self-start lg:self-auto items-center gap-2 rounded-full border border-[#C7903B]/45 bg-[#C7903B]/12 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#F1C980] hover:bg-[#C7903B] hover:text-[#121C16]"
            >
              <span>View Full Books &amp; Chapter Guide</span>
              <ArrowRight size={15} weight="bold" />
            </Link>
          </Reveal>

          {/* Flagship Book Card */}
          <Reveal className="atelier-card-dark rounded-[30px] p-5 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="min-w-0 lg:col-span-5">
                <div className="relative overflow-hidden rounded-2xl border border-[#F6F2EA]/12 aspect-[4/4.5] bg-[#0B120E]">
                  <img
                    src="/images/book-hero.jpg"
                    alt="Fanned cream pages of a hardcover edition in warm studio lighting"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0D1510]/90 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[11px] text-[#E5DEC9]">
                    <span>CHARLES GEER</span>
                    <span className="text-[#C7903B]">AMAZON EDITION</span>
                  </div>
                </div>
              </div>

              <div className="min-w-0 lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-[#C7903B]/45 bg-[#C7903B]/15 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F1C980]">
                    Volume I • Out Now on Amazon
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#F6F2EA]">
                    Uncle Charles Can Help: Practical Wisdom for Everyday Decisions
                  </h3>
                  <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#C7903B]">
                    Written by Charles Geer
                  </p>
                </div>

                <p className="text-sm sm:text-base text-[#C9C1B2] leading-relaxed">
                  Everyone hits crossroads where complicated theory falls short
                  and what you really need is an experienced, honest voice
                  across the table. Charles Geer packs decades of lived
                  perspective and practical habits into chapters short enough to
                  read over morning coffee.
                </p>

                <div
                  role="radiogroup"
                  aria-label="Select book format"
                  className="grid grid-cols-1 sm:grid-cols-3 gap-3"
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
                        className="pressable relative rounded-2xl border border-[#F6F2EA]/14 bg-[#F6F2EA]/[0.03] p-4 text-left transition-colors hover:border-[#C7903B]/45"
                      >
                        {active && (
                          <motion.span
                            layoutId={reduce ? undefined : "activeBookEdition"}
                            transition={springs.snappy}
                            className="absolute inset-0 rounded-2xl border-2 border-[#C7903B] bg-[#C7903B]/12"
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

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5 pt-2">
                  <a
                    href={CLIENT_INFO.amazonUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pressable inline-flex items-center justify-center gap-2.5 rounded-full bg-[#B84A27] px-6 sm:px-7 py-3.5 sm:py-4 text-sm font-semibold text-[#FCF9F3] shadow-lg hover:bg-[#9E3B1C]"
                  >
                    <span>
                      Buy {activeEdition.label} ({activeEdition.price})
                    </span>
                    <ArrowUpRight size={17} weight="bold" className="shrink-0" />
                  </a>

                  <button
                    type="button"
                    onClick={openChapterModal}
                    className="pressable inline-flex items-center justify-center gap-2 rounded-full border border-[#F6F2EA]/25 bg-transparent px-6 py-3.5 sm:py-4 text-sm font-semibold text-[#F6F2EA] hover:border-[#F6F2EA]/60 hover:bg-[#F6F2EA]/6"
                  >
                    <BookBookmark size={17} weight="duotone" className="shrink-0 text-[#C7903B]" />
                    <span>Read Sample Chapter</span>
                  </button>

                  <Link
                    href="/books"
                    className="pressable inline-flex items-center justify-center gap-1.5 px-3 py-3 text-xs sm:text-sm font-semibold text-[#F1C980] hover:underline"
                  >
                    <span>See All 6 Chapters</span>
                    <ArrowRight size={14} weight="bold" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Upcoming Volumes II & III Shelf */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <Reveal className="lg:col-span-4 atelier-card-dark overflow-hidden rounded-3xl p-3 flex flex-col justify-between">
              <div className="relative aspect-[16/10] lg:aspect-auto lg:h-full min-h-[210px] overflow-hidden rounded-2xl">
                <img
                  src="/images/library-warm.jpg"
                  alt="Warmly lit wooden bookshelf holding hardcover volumes"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#121C16]/92 via-[#121C16]/35 to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 space-y-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C7903B]">
                    Coming Down the Road
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-[#F6F2EA]">
                    Two More Books in the Pipeline
                  </h3>
                  <p className="text-xs text-[#C9C1B2]">
                    Reserve launch alerts on the dedicated Books page.
                  </p>
                </div>
              </div>
            </Reveal>

            <StaggerGroup className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {UPCOMING_BOOKS.map((book) => (
                <StaggerItem
                  key={book.volume}
                  className="atelier-card-dark rounded-3xl p-6 sm:p-7 flex flex-col justify-between border border-dashed border-[#C7903B]/35"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="text-[#C7903B] font-semibold">
                        {book.volume} • {book.status}
                      </span>
                      <span className="text-[#C9C1B2]">{book.eta}</span>
                    </div>
                    <h4 className="font-display text-2xl font-semibold text-[#F6F2EA] leading-snug">
                      {book.title}
                    </h4>
                    <p className="text-sm text-[#C9C1B2] leading-relaxed">
                      {book.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      showToast(
                        `Launch alert selected for ${book.volume} — add your email on the Reader Pass!`
                      );
                      focusHeroSubscribe();
                    }}
                    className="pressable mt-6 inline-flex self-start items-center gap-2 rounded-xl border border-[#C7903B]/45 bg-[#C7903B]/14 px-4 py-2.5 text-xs font-semibold text-[#F1C980] hover:bg-[#C7903B] hover:text-[#121C16]"
                  >
                    <BellRinging size={15} weight="duotone" />
                    <span>Notify Me When Published</span>
                  </button>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 02: COURSES & COACHING ROADMAP
         ================================================================= */}
      <section
        id="coaching"
        className="border-b border-[#181614]/10 bg-[#ECE5D7]/65 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="min-w-0 lg:col-span-6 lg:sticky lg:top-28 space-y-6">
              <Reveal className="space-y-3">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#B84A27]">
                  02 / Courses &amp; Coaching Roadmap
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.08] text-[#181614]">
                  Next from Uncle Charles: practical courses &amp; kitchen-table
                  coaching.
                </h2>
                <p className="text-base text-[#524B42] leading-relaxed">
                  Books spark clarity; guided accountability locks it in.
                  Charles Geer is building self-paced practical courses and
                  limited-seat coaching for readers ready to put the frameworks
                  to work.
                </p>
              </Reveal>

              <StaggerGroup className="space-y-4">
                {COACHING_TRACKS.map((track, idx) => (
                  <StaggerItem
                    key={track.code}
                    className="atelier-card rounded-3xl p-6 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#121C16]">
                        {idx === 0 ? (
                          <GraduationCap
                            size={16}
                            weight="duotone"
                            className="text-[#B84A27]"
                          />
                        ) : (
                          <UsersThree
                            size={16}
                            weight="duotone"
                            className="text-[#B84A27]"
                          />
                        )}
                        {track.code}
                      </span>
                      <span className="rounded-full bg-[#B84A27]/12 px-3 py-0.5 font-mono text-[10px] font-semibold text-[#B84A27]">
                        {track.status}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#181614]">
                      {track.title}
                    </h3>
                    <p className="text-sm text-[#524B42] leading-relaxed">
                      {track.description}
                    </p>

                    <ul className="space-y-1.5 pt-1 text-xs sm:text-sm text-[#181614]">
                      {track.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2">
                          <SealCheck
                            size={16}
                            weight="fill"
                            className="shrink-0 text-[#194D33]"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </StaggerItem>
                ))}
              </StaggerGroup>

              <Reveal>
                <Link
                  href="/coaching"
                  className="pressable inline-flex items-center gap-2 rounded-full bg-[#121C16] px-6 py-3.5 text-xs sm:text-sm font-semibold text-[#F6F2EA] hover:bg-[#1E2E24]"
                >
                  <span>Explore Full 4-Module Syllabus &amp; FAQs</span>
                  <ArrowRight size={15} weight="bold" />
                </Link>
              </Reveal>
            </div>

            <Reveal delay={0.1} className="min-w-0 lg:col-span-6">
              <div className="atelier-card rounded-[30px] p-6 sm:p-9 border-2 border-[#181614]/18">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#121C16] px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C7903B]">
                  <Compass size={14} weight="fill" />
                  <span>Early-Access List • 25% Founding Credit</span>
                </div>

                <h3 className="mt-4 font-display text-2xl sm:text-3xl font-semibold text-[#181614]">
                  Reserve Priority Access &amp; Shape Cohort One
                </h3>
                <p className="mt-2 text-sm text-[#524B42] leading-relaxed">
                  Let Charles know what you want help tackling first. Early
                  subscribers get private enrollment invitations before courses
                  and coaching open to the public.
                </p>

                <form
                  onSubmit={handleWaitlistSubmit}
                  noValidate
                  className="mt-6 space-y-4"
                >
                  <div className="space-y-1.5">
                    <label
                      htmlFor="waitlist-first-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#181614]"
                    >
                      First Name
                    </label>
                    <input
                      id="waitlist-first-name"
                      type="text"
                      value={waitlistName}
                      onChange={(e) => setWaitlistName(e.target.value)}
                      placeholder="Your first name"
                      className="w-full rounded-xl border border-[#181614]/20 bg-white px-4 py-3 text-sm text-[#181614] focus:border-[#121C16] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="waitlist-email-input"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#181614]"
                    >
                      Email Address
                    </label>
                    <input
                      id="waitlist-email-input"
                      type="email"
                      value={waitlistEmail}
                      onChange={(e) => setWaitlistEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#181614]/20 bg-white px-4 py-3 text-sm text-[#181614] focus:border-[#121C16] focus:outline-none"
                    />
                  </div>

                  <fieldset className="space-y-2 pt-1">
                    <legend className="text-xs font-semibold uppercase tracking-wider text-[#181614]">
                      What interests you most?
                    </legend>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {[
                        "Self-Paced Playbook Course",
                        "1-on-1 Coaching Session",
                        "Small-Group Reader Circle",
                        "Printable Companion Workbooks",
                      ].map((topic) => {
                        const checked = waitlistTopics.includes(topic);
                        return (
                          <button
                            key={topic}
                            type="button"
                            aria-pressed={checked}
                            onClick={() => toggleWaitlistTopic(topic)}
                            className={`pressable rounded-full border px-3.5 py-2 text-xs font-semibold ${
                              checked
                                ? "border-[#121C16] bg-[#121C16] text-[#F6F2EA]"
                                : "border-[#181614]/18 bg-[#F6F2EA] text-[#524B42] hover:text-[#181614]"
                            }`}
                          >
                            {topic}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <button
                    type="submit"
                    className="pressable mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#B84A27] px-6 py-4 text-sm font-semibold text-[#FCF9F3] shadow-md hover:bg-[#9E3B1C]"
                  >
                    <span>Join Courses &amp; Coaching Waitlist</span>
                    <ArrowRight size={16} weight="bold" />
                  </button>

                  {waitlistStatus.msg && (
                    <p
                      role="status"
                      aria-live="polite"
                      className={`text-xs font-semibold ${
                        waitlistStatus.type === "error"
                          ? "text-[#B84A27]"
                          : "text-[#194D33]"
                      }`}
                    >
                      {waitlistStatus.msg}
                    </p>
                  )}
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =================================================================
          SECTION 03: THE PORCH BLOG & CONTENT-TO-EMAIL BENTO FLYWHEEL
         ================================================================= */}
      <section id="blog" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#B84A27]">
                03 / The Porch Blog &amp; Reader Dispatches
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.08] text-[#181614] max-w-2xl">
                Helpful field notes that bring readers in, capture emails &amp;
                connect to the books.
              </h2>
            </div>
            <Link
              href="/blog"
              className="pressable inline-flex self-start lg:self-auto items-center gap-2 rounded-full border border-[#181614]/20 bg-[#FCFAF5] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#181614] hover:border-[#B84A27] hover:text-[#B84A27]"
            >
              <span>Browse All {BLOG_DISPATCHES.length} Dispatches</span>
              <ArrowRight size={15} weight="bold" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Featured Dispatch #01 (7 cols) */}
            <Reveal className="min-w-0 lg:col-span-7">
              <article className="atelier-card hover-lift h-full rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#7A7165]">
                    <span className="inline-flex items-center gap-1.5 text-[#B84A27] font-semibold">
                      <NewspaperClipping size={16} weight="duotone" />
                      {BLOG_DISPATCHES[0].issue} • {BLOG_DISPATCHES[0].category}
                    </span>
                    <span>{BLOG_DISPATCHES[0].readTime}</span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#181614] leading-snug">
                    <Link
                      href={`/blog/${BLOG_DISPATCHES[0].slug}`}
                      className="hover:text-[#B84A27] transition-colors"
                    >
                      {BLOG_DISPATCHES[0].title}
                    </Link>
                  </h3>

                  <p className="text-sm sm:text-base text-[#524B42] leading-relaxed">
                    {BLOG_DISPATCHES[0].excerpt}
                  </p>

                  <div className="rounded-2xl border-l-4 border-[#C7903B] bg-[#ECE5D7]/60 px-4 py-3 font-display text-sm italic text-[#181614]">
                    “{BLOG_DISPATCHES[0].takeawayRule}”
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#181614]/10 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => openBlogModal(BLOG_DISPATCHES[0].id)}
                    className="font-mono text-xs font-semibold text-[#524B42] underline underline-offset-4 hover:text-[#181614]"
                  >
                    Quick Preview
                  </button>
                  <Link
                    href={`/blog/${BLOG_DISPATCHES[0].slug}`}
                    className="pressable inline-flex items-center gap-1.5 rounded-full bg-[#121C16] px-4 py-2 text-xs font-semibold text-[#F6F2EA] hover:bg-[#1E2E24]"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight size={14} weight="bold" />
                  </Link>
                </div>
              </article>
            </Reveal>

            {/* Stacked Dispatches #02 & #03 (5 cols) */}
            <StaggerGroup className="min-w-0 lg:col-span-5 flex flex-col gap-6">
              {BLOG_DISPATCHES.slice(1, 3).map((post) => (
                <StaggerItem
                  key={post.id}
                  className="atelier-card hover-lift flex-1 rounded-3xl p-6 flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7A7165]">
                      <span className="font-semibold text-[#B84A27]">
                        {post.issue} • {post.category}
                      </span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#181614] leading-snug">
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

                  <div className="mt-4 pt-3.5 border-t border-[#181614]/10 flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-[#7A7165]">
                      {post.pairedLabel}
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="pressable inline-flex items-center gap-1 text-xs font-semibold text-[#B84A27]"
                    >
                      <span>Read</span>
                      <ArrowRight size={13} weight="bold" />
                    </Link>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          {/* Inline Blog Subscriber Capture Strip */}
          <Reveal className="atelier-card-dark rounded-3xl p-6 sm:p-9 text-[#F6F2EA]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-2">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#C7903B]">
                  <Notebook size={16} weight="duotone" />
                  <span>The Tuesday Porch Letter</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold">
                  Turn casual blog readers into lifelong book &amp; coaching
                  subscribers.
                </h3>
                <p className="text-sm text-[#C9C1B2] max-w-xl">
                  Get one plain-spoken dispatch every Tuesday morning—plus
                  release alerts for Volumes II &amp; III and early-bird
                  coaching invitations.
                </p>
              </div>

              <div className="min-w-0 lg:col-span-5">
                <form
                  onSubmit={handleBlogSubSubmit}
                  noValidate
                  className="flex flex-col sm:flex-row gap-2.5"
                >
                  <label htmlFor="blog-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="blog-newsletter-email"
                    type="email"
                    value={blogEmail}
                    onChange={(e) => setBlogEmail(e.target.value)}
                    placeholder="Your email address..."
                    className="min-w-0 flex-1 rounded-xl border border-[#F6F2EA]/20 bg-white px-4 py-3.5 text-sm text-[#181614] placeholder:text-[#7A7165] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="pressable shrink-0 rounded-xl bg-[#B84A27] px-6 py-3.5 text-sm font-semibold text-[#FCF9F3] hover:bg-[#9E3B1C]"
                  >
                    Join the List
                  </button>
                </form>
                {blogSubStatus.msg && (
                  <p
                    role="status"
                    aria-live="polite"
                    className={`mt-2 text-xs font-semibold ${
                      blogSubStatus.type === "error"
                        ? "text-[#FF9E80]"
                        : "text-[#7FE09E]"
                    }`}
                  >
                    {blogSubStatus.msg}
                  </p>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =================================================================
          SECTION 04: ABOUT CHARLES GEER + CONTACT GATEWAY
         ================================================================= */}
      <section
        id="about"
        className="border-t border-[#181614]/10 bg-[#ECE5D7]/60 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal className="min-w-0 lg:col-span-5 space-y-4">
              {/* Primary Portrait Frame */}
              <div className="atelier-card overflow-hidden rounded-3xl p-3">
                <div className="aspect-square overflow-hidden rounded-2xl bg-[#181614]">
                  <img
                    src="/images/charles-geer-portrait.jpg"
                    alt="Charles Geer — Author and Founder of Uncle Charles Can Help"
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-3.5 pb-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7A7165]">
                    Founder &amp; Author
                  </span>
                  <strong className="font-display text-base text-[#181614]">
                    Charles Geer • Uncle Charles Can Help
                  </strong>
                </div>
              </div>

              {/* Secondary Portrait & Credential Card */}
              <div className="atelier-card rounded-3xl p-3.5 flex items-center gap-4">
                <div className="h-24 w-24 sm:h-28 sm:w-28 shrink-0 overflow-hidden rounded-2xl bg-[#181614]">
                  <img
                    src="/images/charles-geer-glasses.jpg"
                    alt="Studio portrait of author Charles Geer wearing eyeglasses"
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0 space-y-1 pr-1">
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[#B84A27]">
                    From the Desk of Charles Geer
                  </span>
                  <p className="font-display text-base sm:text-lg font-semibold text-[#181614] leading-snug">
                    Published Amazon Author &amp; Practical Mentor
                  </p>
                  <p className="text-xs text-[#524B42] leading-relaxed">
                    {CLIENT_INFO.locationLabel} • Books, Porch Dispatches &amp; Coaching
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 space-y-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#B84A27]">
                04 / About Charles Geer
              </p>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.08] text-[#181614]">
                Why “Uncle Charles Can Help”? Because everyone deserves someone
                steady in their corner.
              </h2>

              <p className="text-base sm:text-lg text-[#181614] font-medium leading-relaxed">
                Think about the sharpest uncle, neighbor, or mentor you ever
                trusted—the one who skipped the lecture, poured a fresh cup of
                coffee, and helped you see the next right step in plain English.
              </p>

              <blockquote className="atelier-card rounded-2xl border-l-4 border-l-[#C7903B] p-5 sm:p-6">
                <Quotes
                  size={24}
                  weight="fill"
                  className="text-[#C7903B] mb-2"
                />
                <p className="font-display text-lg sm:text-xl italic text-[#181614] leading-relaxed">
                  “Good help should never feel complicated. Sometimes all it
                  takes is an honest page, twenty quiet minutes, and somebody
                  reminding you that you have more tools than you think.”
                </p>
                <cite className="mt-2 block font-mono text-xs not-italic uppercase tracking-[0.16em] text-[#B84A27]">
                  — Charles Geer
                </cite>
              </blockquote>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/about"
                  className="pressable inline-flex items-center gap-2 rounded-full bg-[#121C16] px-6 py-3.5 text-xs sm:text-sm font-semibold text-[#F6F2EA] hover:bg-[#1D2D23]"
                >
                  <span>Read Charles’s Full Story &amp; Philosophy</span>
                  <ArrowRight size={15} weight="bold" />
                </Link>

                <Link
                  href="/contact"
                  className="pressable inline-flex items-center gap-2 rounded-full border border-[#181614]/22 bg-[#FCFAF5] px-6 py-3.5 text-xs sm:text-sm font-semibold text-[#181614] hover:border-[#B84A27] hover:text-[#B84A27]"
                >
                  <span>Open Reader Mailbag &amp; Contact</span>
                  <ArrowRight size={15} weight="bold" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Direct Contact Gateway Strip */}
          <Reveal
            id="contact"
            className="atelier-card rounded-3xl p-6 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div className="space-y-1.5 max-w-xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#B84A27]">
                05 / Direct Desk &amp; Reader Mailbag
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#181614]">
                Have an “Ask Uncle Charles” question or bulk book inquiry?
              </h3>
              <p className="text-sm text-[#524B42]">
                Reach out directly by phone, email, or our dedicated Reader
                Mailbag page.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${CLIENT_INFO.email}`}
                className="pressable inline-flex items-center gap-2 rounded-full border border-[#181614]/18 bg-white px-4 py-3 text-xs sm:text-sm font-semibold text-[#181614]"
              >
                <EnvelopeSimple size={17} weight="duotone" className="text-[#B84A27]" />
                <span>{CLIENT_INFO.email}</span>
              </a>

              <a
                href={CLIENT_INFO.phoneHref}
                className="pressable inline-flex items-center gap-2 rounded-full border border-[#181614]/18 bg-white px-4 py-3 text-xs sm:text-sm font-semibold text-[#181614]"
              >
                <PhoneCall size={17} weight="duotone" className="text-[#B84A27]" />
                <span>{CLIENT_INFO.phoneDisplay}</span>
              </a>

              <Link
                href="/contact"
                className="pressable inline-flex items-center gap-2 rounded-full bg-[#B84A27] px-6 py-3 text-xs sm:text-sm font-semibold text-[#FCF9F3] hover:bg-[#9E3B1C]"
              >
                <span>Write a Note</span>
                <ArrowRight size={15} weight="bold" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

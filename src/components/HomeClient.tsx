"use client";

import React, { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BellRinging,
  BookBookmark,
  BookOpenText,
  CheckCircle,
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
  MERCH_PRODUCTS,
  UPCOMING_BOOKS,
  type MerchProduct,
} from "@/data/siteData";
import { motionTokens, springs } from "@/lib/motion-tokens";
import {
  LivePulseDot,
  MouseTiltFrame,
  Reveal,
  ScrollProgressBar,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { MerchShowcase } from "@/components/MerchShowcase";
import { BagDrawer, type CartItem } from "@/components/BagDrawer";
import { ReaderModal, type ReaderModalTarget } from "@/components/ReaderModal";

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function HomeClient() {
  const reduce = useReducedMotion();
  const heroEmailRef = useRef<HTMLInputElement>(null);

  // Shopping Bag State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);

  // Reader Modal State (Chapter 1 or Blog Dispatch)
  const [readerTarget, setReaderTarget] = useState<ReaderModalTarget>(null);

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

  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactTopic, setContactTopic] = useState(
    "Ask Uncle Charles (Question for the Blog)"
  );
  const [contactMessage, setContactMessage] = useState("");
  const [contactOptIn, setContactOptIn] = useState(true);
  const [contactStatus, setContactStatus] = useState<{
    type: "idle" | "error" | "success";
    msg: string;
  }>({ type: "idle", msg: "" });

  // Toast State
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? null : curr));
    }, 3400);
  }, []);

  // Cart Actions
  const handleAddToCart = useCallback(
    (product: MerchProduct, variant: string) => {
      const key = `${product.id}::${variant}`;
      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, qty: item.qty + 1 } : item
          );
        }
        return [
          ...prev,
          {
            key,
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            variant,
            qty: 1,
          },
        ];
      });
      setBagOpen(true);
    },
    []
  );

  const handleAddBundle = useCallback(() => {
    const key = "morning-chapter-bundle::Mug + Dad Cap + Signature Tee (L)";
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          id: "morning-chapter-bundle",
          title: "“Morning Chapter” 3-Piece Reader Bundle",
          price: 74,
          image: "/images/merch-mug.jpg",
          variant: "Ceramic Mug + Washed Dad Cap + Signature Tee (L)",
          qty: 1,
        },
      ];
    });
    setBagOpen(true);
  }, []);

  const handleUpdateQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  }, []);

  const handleRemoveCartItem = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const focusHeroSubscribe = useCallback(() => {
    heroEmailRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => heroEmailRef.current?.focus(), 420);
  }, []);

  const toggleWaitlistTopic = (topic: string) => {
    setWaitlistTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  // Form Handlers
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
    setTimeout(() => setReaderTarget({ type: "chapter" }), 420);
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
      msg: `Subscribed (${blogEmail.trim()})! Tuesday dispatches & merch perks unlocked.`,
    });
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
    setWaitlistName("");
    setWaitlistEmail("");
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !contactName.trim() ||
      !isValidEmail(contactEmail) ||
      !contactMessage.trim()
    ) {
      setContactStatus({
        type: "error",
        msg: "Please fill in your name, valid email address, and message.",
      });
      return;
    }
    setContactStatus({
      type: "success",
      msg: `Thanks, ${contactName.trim()}! Inquiry queued for ${CLIENT_INFO.email}.`,
    });
    setContactName("");
    setContactPhone("");
    setContactEmail("");
    setContactMessage("");
  };

  const totalBagCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <>
      <ScrollProgressBar />

      <Navbar
        bagCount={totalBagCount}
        onOpenBag={() => setBagOpen(true)}
        onOpenChapter={() => setReaderTarget({ type: "chapter" })}
      />

      <main id="main-content" className="relative w-full max-w-full overflow-x-clip">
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
                    <span>Author Charles Geer • Books, Gear &amp; Guidance</span>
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
                    published book on Amazon, upcoming follow-up volumes, sturdy
                    morning mugs, broken-in caps, heavyweight cotton tees, and
                    weekly porch dispatches—with practical courses and coaching on
                    the horizon.
                  </p>
                </Reveal>

                <Reveal delay={0.18}>
                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5 pt-1">
                    <a
                      href="#books"
                      className="pressable inline-flex items-center justify-center gap-2.5 rounded-full bg-[#B84A27] px-6 sm:px-7 py-3.5 sm:py-4 text-sm font-semibold text-[#FCF9F3] shadow-[0_14px_32px_-10px_rgba(184,74,39,0.55)] hover:bg-[#9E3B1C]"
                    >
                      <span>Explore Book One on Amazon</span>
                      <ArrowUpRight size={17} weight="bold" className="shrink-0" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setReaderTarget({ type: "chapter" })}
                      className="pressable inline-flex items-center justify-center gap-2 rounded-full border border-[#181614]/22 bg-[#FCFAF5] px-6 py-3.5 sm:py-4 text-sm font-semibold text-[#181614] hover:border-[#181614]/45"
                    >
                      <BookOpenText
                        size={17}
                        weight="duotone"
                        className="shrink-0 text-[#B84A27]"
                      />
                      <span>Read Chapter 1 Free</span>
                    </button>

                    <a
                      href="#merch"
                      className="pressable inline-flex items-center justify-center sm:justify-start gap-1.5 px-2 py-2 text-sm font-semibold text-[#121C16] underline decoration-[#C7903B] decoration-2 underline-offset-4 hover:text-[#B84A27]"
                    >
                      <span>Shop Cups, Hats &amp; Tees</span>
                      <ArrowDown size={15} weight="bold" />
                    </a>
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
                        Everyday Goods
                      </dt>
                      <dd className="mt-0.5 text-xs sm:text-sm text-[#524B42]">
                        Ceramic cups, washed caps &amp; 6.5 oz cotton tees
                      </dd>
                    </div>
                    <div>
                      <dt className="font-display text-xl font-semibold text-[#181614]">
                        Next Horizon
                      </dt>
                      <dd className="mt-0.5 text-xs sm:text-sm text-[#524B42]">
                        Porch blog letters, courses &amp; 1-on-1 coaching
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

                        {/* Top Stamp Pill */}
                        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                          <span className="rounded-full border border-[#C7903B]/50 bg-[#121C16]/85 px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F6F2EA] backdrop-blur-md">
                            Available Now on Amazon
                          </span>
                          <span className="rounded-full bg-[#FCFAF5]/90 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#181614]">
                            Vol. I
                          </span>
                        </div>

                        {/* Collector Jacket Plate Overlay */}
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

                  {/* Perforated Tear-Off Reader Pass Ticket (Email Capture Lead Magnet) */}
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
                      First word on Books 2 &amp; 3, subscriber merch drops, and
                      early coaching seats.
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
              <p className="max-w-md text-sm sm:text-base text-[#C9C1B2] leading-relaxed">
                One published volume live today on Amazon, with two follow-up
                titles currently in development on Charles Geer’s desk.
              </p>
            </Reveal>

            {/* Flagship Book Card (Asymmetric 5/7 Split) */}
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
                    <span className="rounded-full border border-[#F6F2EA]/14 bg-[#F6F2EA]/6 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#C9C1B2]">
                      Ready for Final Amazon ASIN Link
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
                    perspective and practical habits into chapters short enough
                    to read over morning coffee—and sharp enough to use the same
                    afternoon.
                  </p>

                  {/* Interactive Edition Switcher with layoutId */}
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
                      onClick={() => setReaderTarget({ type: "chapter" })}
                      className="pressable inline-flex items-center justify-center gap-2 rounded-full border border-[#F6F2EA]/25 bg-transparent px-6 py-3.5 sm:py-4 text-sm font-semibold text-[#F6F2EA] hover:border-[#F6F2EA]/60 hover:bg-[#F6F2EA]/6"
                    >
                      <BookBookmark size={17} weight="duotone" className="shrink-0 text-[#C7903B]" />
                      <span>Read Sample Chapter</span>
                    </button>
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
                      Tap notify on either volume to get Charles’s release-day
                      email.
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
            SECTION 02: CUPS, HATS & T-SHIRTS STOREFRONT
           ================================================================= */}
        <section id="merch" className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
            <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-3">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#B84A27]">
                  02 / Everyday Goods &amp; Apparel
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.08] text-[#181614] max-w-2xl">
                  Built to carry daily: heavyweight cups, broken-in caps &amp;
                  signature tees.
                </h2>
              </div>
              <p className="max-w-md text-sm sm:text-base text-[#524B42] leading-relaxed">
                Filter by category, pick your size or glaze finish, and test the
                live slide-over bag drawer.
              </p>
            </Reveal>

            <MerchShowcase
              onAddToCart={handleAddToCart}
              onAddBundle={handleAddBundle}
            />
          </div>
        </section>

        {/* =================================================================
            SECTION 03: COURSES & COACHING ROADMAP (STICKY SPLIT + WAITLIST)
           ================================================================= */}
        <section
          id="coaching"
          className="border-y border-[#181614]/10 bg-[#ECE5D7]/65 py-20 sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left 6 Columns: Sticky Curriculum & Coaching Vision */}
              <div className="min-w-0 lg:col-span-6 lg:sticky lg:top-28 space-y-6">
                <Reveal className="space-y-3">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#B84A27]">
                    03 / Courses &amp; Coaching Roadmap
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
              </div>

              {/* Right 6 Columns: Founding Cohort Waitlist Capture */}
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
            SECTION 04: THE PORCH BLOG & CONTENT-TO-EMAIL BENTO FLYWHEEL
           ================================================================= */}
        <section id="blog" className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
            <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-3">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#B84A27]">
                  04 / The Porch Blog &amp; Reader Flywheel
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.08] text-[#181614] max-w-2xl">
                  Helpful field notes that bring people in, capture emails &amp;
                  move books and gear.
                </h2>
              </div>
              <p className="max-w-md text-sm sm:text-base text-[#524B42] leading-relaxed">
                Tap any dispatch below to open the built-in article reader and
                see how every post connects to Charles’s email list and store.
              </p>
            </Reveal>

            {/* Asymmetric Bento 2.0 Layout (7 / 5 split instead of generic 3 equal cards) */}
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
                      <button
                        type="button"
                        onClick={() =>
                          setReaderTarget({
                            type: "blog",
                            id: BLOG_DISPATCHES[0].id,
                          })
                        }
                        className="text-left hover:text-[#B84A27] transition-colors"
                      >
                        {BLOG_DISPATCHES[0].title}
                      </button>
                    </h3>

                    <p className="text-sm sm:text-base text-[#524B42] leading-relaxed">
                      {BLOG_DISPATCHES[0].excerpt}
                    </p>

                    <div className="rounded-2xl border-l-4 border-[#C7903B] bg-[#ECE5D7]/60 px-4 py-3 font-display text-sm italic text-[#181614]">
                      “{BLOG_DISPATCHES[0].takeawayRule}”
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#181614]/10 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-xs text-[#524B42]">
                      {BLOG_DISPATCHES[0].pairedLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setReaderTarget({
                          type: "blog",
                          id: BLOG_DISPATCHES[0].id,
                        })
                      }
                      className="pressable inline-flex items-center gap-1.5 rounded-full bg-[#121C16] px-4 py-2 text-xs font-semibold text-[#F6F2EA] hover:bg-[#1E2E24]"
                    >
                      <span>Read Full Dispatch</span>
                      <ArrowRight size={14} weight="bold" />
                    </button>
                  </div>
                </article>
              </Reveal>

              {/* Stacked Dispatches #02 & #03 (5 cols) */}
              <StaggerGroup className="min-w-0 lg:col-span-5 flex flex-col gap-6">
                {BLOG_DISPATCHES.slice(1).map((post) => (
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
                        <button
                          type="button"
                          onClick={() =>
                            setReaderTarget({ type: "blog", id: post.id })
                          }
                          className="text-left hover:text-[#B84A27] transition-colors"
                        >
                          {post.title}
                        </button>
                      </h3>
                      <p className="text-sm text-[#524B42] leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-[#181614]/10 flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-[#7A7165]">
                        {post.pairedLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setReaderTarget({ type: "blog", id: post.id })
                        }
                        className="pressable inline-flex items-center gap-1 text-xs font-semibold text-[#B84A27]"
                      >
                        <span>Read</span>
                        <ArrowRight size={13} weight="bold" />
                      </button>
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
                    buyers.
                  </h3>
                  <p className="text-sm text-[#C9C1B2] max-w-xl">
                    Get one plain-spoken dispatch every Tuesday morning—plus
                    launch alerts for Volumes II &amp; III and subscriber-only
                    merch perks.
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
            SECTION 05: ABOUT CHARLES GEER ("WHY UNCLE CHARLES CAN HELP")
           ================================================================= */}
        <section
          id="about"
          className="border-t border-[#181614]/10 py-20 sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left 5 Columns: Real Fountain Pen & Journal Study Frame */}
              <Reveal className="lg:col-span-5 space-y-4">
                <div className="atelier-card overflow-hidden rounded-3xl p-3">
                  <div className="aspect-[4/4.3] overflow-hidden rounded-2xl bg-[#181614]">
                    <img
                      src="/images/author-desk.jpg"
                      alt="Black and gold fountain pen resting on an open manuscript notebook"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 px-2 pt-3.5 pb-1">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7A7165]">
                      From the Desk of
                    </span>
                    <strong className="font-display text-base text-[#181614]">
                      Charles Geer • Author &amp; Founder
                    </strong>
                  </div>
                </div>

                <div className="rounded-2xl border border-dashed border-[#181614]/22 bg-[#ECE5D7]/60 px-4 py-3 text-xs text-[#524B42]">
                  <span className="font-mono font-semibold uppercase tracking-wider text-[#181614]">
                    Author Portrait Slot:{" "}
                  </span>
                  Ready to feature Charles Geer’s official headshot alongside his
                  manuscript desk photography prior to launch.
                </div>
              </Reveal>

              {/* Right 7 Columns: Narrative Story & Values */}
              <Reveal delay={0.1} className="lg:col-span-7 space-y-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#B84A27]">
                  05 / About Charles Geer
                </p>

                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.08] text-[#181614]">
                  Why “Uncle Charles Can Help”? Because everyone deserves someone
                  steady in their corner.
                </h2>

                <p className="text-base sm:text-lg text-[#181614] font-medium leading-relaxed">
                  Think about the sharpest uncle, neighbor, or mentor you ever
                  trusted—the one who skipped the lecture, poured a fresh cup of
                  coffee, and helped you see the next right step in plain
                  English.
                </p>

                <p className="text-sm sm:text-base text-[#524B42] leading-relaxed">
                  Founded by author <strong className="text-[#181614]">Charles Geer</strong>,{" "}
                  <em>Uncle Charles Can Help</em> brings together published and
                  upcoming Amazon books, durable everyday gear worth wearing, and
                  practical blogs and future coaching built for real life.
                </p>

                <blockquote className="atelier-card rounded-2xl border-l-4 border-l-[#C7903B] p-5 sm:p-6">
                  <Quotes
                    size={24}
                    weight="fill"
                    className="text-[#C7903B] mb-2"
                  />
                  <p className="font-display text-lg sm:text-xl italic text-[#181614] leading-relaxed">
                    “Good help should never feel complicated. Sometimes all it
                    takes is an honest page, a warm mug in your hand, and
                    somebody reminding you that you have more tools than you
                    think.”
                  </p>
                  <cite className="mt-2 block font-mono text-xs not-italic uppercase tracking-[0.16em] text-[#B84A27]">
                    — Charles Geer
                  </cite>
                </blockquote>
              </Reveal>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 06: CONTACT & READER MAILBAG
           ================================================================= */}
        <section
          id="contact"
          className="border-t border-[#181614]/10 bg-[#ECE5D7]/70 py-20 sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left 5 Columns: Direct Phone & Email Cards */}
              <Reveal className="min-w-0 lg:col-span-5 space-y-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#B84A27]">
                  06 / Direct Contact &amp; Mailbag
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.1] text-[#181614]">
                  Send a blog question, bulk book request, or coaching inquiry.
                </h2>
                <p className="text-sm sm:text-base text-[#524B42] leading-relaxed">
                  Write directly to Charles Geer. Reader questions can also be
                  featured anonymously in upcoming <em>Ask Uncle Charles</em>{" "}
                  blog dispatches.
                </p>

                <div className="space-y-3.5 pt-1">
                  <a
                    href={`mailto:${CLIENT_INFO.email}`}
                    className="atelier-card hover-lift flex items-center gap-4 rounded-2xl p-4 sm:p-5"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#121C16] text-[#C7903B]">
                      <EnvelopeSimple size={22} weight="duotone" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#7A7165]">
                        Direct Email
                      </span>
                      <strong className="block truncate font-display text-lg text-[#181614]">
                        {CLIENT_INFO.email}
                      </strong>
                    </span>
                  </a>

                  <a
                    href={CLIENT_INFO.phoneHref}
                    className="atelier-card hover-lift flex items-center gap-4 rounded-2xl p-4 sm:p-5"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#121C16] text-[#C7903B]">
                      <PhoneCall size={22} weight="duotone" />
                    </span>
                    <span>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#7A7165]">
                        Direct Phone • {CLIENT_INFO.locationLabel}
                      </span>
                      <strong className="block font-display text-lg text-[#181614]">
                        {CLIENT_INFO.phoneDisplay}
                      </strong>
                    </span>
                  </a>
                </div>
              </Reveal>

              {/* Right 7 Columns: Interactive Contact Form */}
              <Reveal delay={0.1} className="min-w-0 lg:col-span-7">
                <div className="atelier-card rounded-[30px] p-6 sm:p-9">
                  <h3 className="font-display text-2xl font-semibold text-[#181614]">
                    Write a Note to Uncle Charles
                  </h3>

                  <form
                    onSubmit={handleContactSubmit}
                    noValidate
                    className="mt-6 space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-full-name"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#181614]"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-full-name"
                          type="text"
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Your name"
                          className="w-full rounded-xl border border-[#181614]/20 bg-white px-4 py-3 text-sm text-[#181614] focus:border-[#121C16] focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-phone-num"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#181614]"
                        >
                          Phone (Optional)
                        </label>
                        <input
                          id="contact-phone-num"
                          type="tel"
                          value={contactPhone}
                          onChange={(e) => setContactPhone(e.target.value)}
                          placeholder="(702) 000-0000"
                          className="w-full rounded-xl border border-[#181614]/20 bg-white px-4 py-3 text-sm text-[#181614] focus:border-[#121C16] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-email-addr"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#181614]"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email-addr"
                          type="email"
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-xl border border-[#181614]/20 bg-white px-4 py-3 text-sm text-[#181614] focus:border-[#121C16] focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-topic-select"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#181614]"
                        >
                          Topic
                        </label>
                        <select
                          id="contact-topic-select"
                          value={contactTopic}
                          onChange={(e) => setContactTopic(e.target.value)}
                          className="w-full rounded-xl border border-[#181614]/20 bg-white px-4 py-3 text-sm text-[#181614] focus:border-[#121C16] focus:outline-none"
                        >
                          <option>
                            Ask Uncle Charles (Question for the Blog)
                          </option>
                          <option>Books &amp; Bulk Amazon Orders</option>
                          <option>Cups, Hats &amp; T-Shirts Storefront</option>
                          <option>Upcoming Courses &amp; Coaching</option>
                          <option>General Hello</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-msg-body"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#181614]"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-msg-body"
                        rows={4}
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        placeholder="How can Uncle Charles help?"
                        className="w-full rounded-xl border border-[#181614]/20 bg-white px-4 py-3 text-sm text-[#181614] focus:border-[#121C16] focus:outline-none"
                      />
                    </div>

                    <label className="flex items-start gap-2.5 text-xs text-[#524B42] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={contactOptIn}
                        onChange={(e) => setContactOptIn(e.target.checked)}
                        className="mt-0.5 accent-[#B84A27]"
                      />
                      <span>
                        Also send me the free Chapter 1 excerpt and Charles’s
                        weekly Tuesday Porch Letter.
                      </span>
                    </label>

                    <button
                      type="submit"
                      className="pressable inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#121C16] px-6 py-4 text-sm font-semibold text-[#F6F2EA] hover:bg-[#1E2E24]"
                    >
                      <span>Send Message to Charles Geer</span>
                      <ArrowRight size={16} weight="bold" />
                    </button>

                    {contactStatus.msg && (
                      <p
                        role="status"
                        aria-live="polite"
                        className={`text-xs font-semibold ${
                          contactStatus.type === "error"
                            ? "text-[#B84A27]"
                            : "text-[#194D33]"
                        }`}
                      >
                        {contactStatus.msg}
                      </p>
                    )}
                  </form>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* ===================================================================
          PRINT-HOUSE COLOPHON FOOTER
         =================================================================== */}
      <footer className="w-full max-w-full overflow-x-clip bg-[#0E1511] text-[#F6F2EA] pt-16 pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row justify-between gap-10 pb-10 border-b border-[#F6F2EA]/10">
            <div className="max-w-md space-y-3">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-dashed border-[#C7903B] font-display font-bold text-[#F6F2EA]">
                  UC
                </span>
                <div>
                  <p className="font-display text-xl font-semibold">
                    {CLIENT_INFO.brandName}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C7903B]">
                    By {CLIENT_INFO.authorName}
                  </p>
                </div>
              </div>
              <p className="text-sm text-[#C9C1B2] leading-relaxed">
                Books on Amazon, everyday cups, hats, and heavyweight tees,
                honest weekly field notes, and upcoming practical coaching.
              </p>
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#C7903B]">
                <a href={`mailto:${CLIENT_INFO.email}`} className="hover:underline">
                  {CLIENT_INFO.email}
                </a>
                <span>•</span>
                <a href={CLIENT_INFO.phoneHref} className="hover:underline">
                  {CLIENT_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-10 sm:gap-16 text-sm">
              <div className="space-y-2.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C7903B]">
                  Sections
                </p>
                <ul className="space-y-2 text-[#C9C1B2]">
                  <li>
                    <a href="#home" className="hover:text-[#F6F2EA]">
                      Home
                    </a>
                  </li>
                  <li>
                    <a href="#books" className="hover:text-[#F6F2EA]">
                      Books on Amazon
                    </a>
                  </li>
                  <li>
                    <a href="#merch" className="hover:text-[#F6F2EA]">
                      Cups, Hats &amp; Tees
                    </a>
                  </li>
                  <li>
                    <a href="#coaching" className="hover:text-[#F6F2EA]">
                      Courses &amp; Coaching
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C7903B]">
                  Reader Hub
                </p>
                <ul className="space-y-2 text-[#C9C1B2]">
                  <li>
                    <a href="#blog" className="hover:text-[#F6F2EA]">
                      The Porch Blog
                    </a>
                  </li>
                  <li>
                    <a href="#about" className="hover:text-[#F6F2EA]">
                      About Charles Geer
                    </a>
                  </li>
                  <li>
                    <a href="#contact" className="hover:text-[#F6F2EA]">
                      Contact &amp; Mailbag
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setReaderTarget({ type: "chapter" })}
                      className="hover:text-[#F6F2EA]"
                    >
                      Read Chapter 1 Free
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="select-none break-words text-center font-display text-[clamp(1.65rem,7.2vw,4.5rem)] leading-tight font-bold tracking-tight text-[#F6F2EA]/[0.07]"
          >
            UNCLE CHARLES CAN HELP
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#F6F2EA]/8 pt-6 text-xs text-[#C9C1B2]">
            <p>
              &copy; {new Date().getFullYear()} {CLIENT_INFO.brandName} •{" "}
              {CLIENT_INFO.authorName}. All rights reserved.
            </p>
            <p className="font-mono text-[11px] text-[#C7903B]">
              1-Page Interactive Concept • GoExecution
            </p>
          </div>
        </div>
      </footer>

      {/* Slide-over Shopping Bag Drawer */}
      <BagDrawer
        isOpen={bagOpen}
        items={cart}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveCartItem}
      />

      {/* Sample Chapter & Blog Dispatch Reader Modal */}
      <ReaderModal
        target={readerTarget}
        onClose={() => setReaderTarget(null)}
        onAddProduct={handleAddToCart}
        onJumpToSubscribe={focusHeroSubscribe}
      />

      {/* Spring Toast Notification */}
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
            <CheckCircle size={17} weight="fill" className="shrink-0 text-[#5EC27D]" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

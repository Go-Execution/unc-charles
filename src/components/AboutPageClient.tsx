"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenText,
  Compass,
  MicrophoneStage,
  Quotes,
  Sparkle,
} from "@phosphor-icons/react";
import { CLIENT_INFO } from "@/data/siteData";
import { motionTokens } from "@/lib/motion-tokens";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { useSiteShell } from "@/components/SiteShell";

const PRINCIPLES = [
  {
    num: "01",
    title: "Plain English Beats Jargon",
    body: "Never use a ten-dollar academic word when a fifty-cent honest sentence helps someone see their next step faster.",
  },
  {
    num: "02",
    title: "Slow Down Before You Swing",
    body: "Twenty quiet minutes with a pen and a hot cup of coffee prevents ninety percent of rushed, expensive mistakes.",
  },
  {
    num: "03",
    title: "Lived Miles Over Theory",
    body: "Every chapter, blog dispatch, and future course comes from real-world detours, repairs, and tested habits—never ivory-tower guesswork.",
  },
  {
    num: "04",
    title: "Leave the Porch Light On",
    body: "Good mentorship respects people’s dignity. Skip the guilt lectures so folks actually feel welcome calling when life gets tangled.",
  },
];

const ROADMAP_STAGES = [
  {
    stage: "STAGE 01 • LIVE TODAY",
    title: "Book One Selling on Amazon",
    detail:
      "The debut volume of Uncle Charles Can Help available in Paperback, Hardcover, and Kindle digital editions.",
  },
  {
    stage: "STAGE 02 • ACTIVE WEEKLY",
    title: "The Porch Blog & Tuesday Reader List",
    detail:
      "Weekly practical dispatches and anonymous Ask Uncle Charles Q&A essays building a direct reader community.",
  },
  {
    stage: "STAGE 03 • IN MANUSCRIPT",
    title: "Follow-Up Volumes II & III",
    detail:
      "Staying Steady When Plans Change and The Kitchen-Table Field Guide expanding the series on Amazon.",
  },
  {
    stage: "STAGE 04 • OPENING NEXT",
    title: "Self-Paced Playbooks & 1-on-1 Coaching",
    detail:
      "Structured video modules, printable decision worksheets, and private sounding-board sessions with Charles Geer.",
  },
];

export function AboutPageClient() {
  const { openChapterModal } = useSiteShell();

  return (
    <>
      {/* ===================================================================
          ABOUT HERO: CHARLES GEER & THE ORIGIN STORY
         =================================================================== */}
      <section className="py-16 sm:py-24 border-b border-[#181614]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left 7 Cols */}
            <div className="min-w-0 lg:col-span-7 space-y-6">
              <Reveal distance={motionTokens.distance.sm}>
                <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-[#181614]/15 bg-[#ECE5D7]/85 px-4 py-1.5 font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.15em] text-[#181614]">
                  <Sparkle size={14} weight="fill" className="text-[#B84A27]" />
                  <span>About the Author • Charles Geer</span>
                </div>
              </Reveal>

              <Reveal delay={0.06}>
                <h1 className="font-display text-3xl sm:text-5xl xl:text-[3.5rem] font-semibold tracking-tight leading-[1.07] text-[#181614]">
                  Why “Uncle Charles Can Help”?
                  <span className="mt-1 block italic font-medium text-[#B84A27]">
                    Because everyone needs someone steady in their corner.
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={0.12} className="space-y-4 text-base sm:text-lg text-[#524B42] leading-relaxed">
                <p className="font-medium text-[#181614]">
                  Think back to the wisest uncle, neighbor, or mentor you ever
                  knew—the one who never talked down to you, never panicked when
                  plans fell apart, and always sent you home clearer than you
                  walked in.
                </p>
                <p>
                  Created by author <strong className="text-[#181614]">Charles Geer</strong>,{" "}
                  <em>Uncle Charles Can Help</em> was built to put that exact
                  kitchen-table steadiness into print and practice. What started
                  with one book on Amazon is growing into a multi-volume series,
                  a weekly reader publication, and hands-on courses and coaching
                  for everyday people navigating real decisions.
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-2">
                  <button
                    type="button"
                    onClick={openChapterModal}
                    className="pressable inline-flex items-center justify-center gap-2 rounded-full bg-[#B84A27] px-7 py-4 text-sm font-semibold text-[#FCF9F3] shadow-md hover:bg-[#9E3B1C]"
                  >
                    <BookOpenText size={18} weight="bold" />
                    <span>Read Chapter 1 Free</span>
                  </button>

                  <Link
                    href="/books"
                    className="pressable inline-flex items-center justify-center gap-2 rounded-full border border-[#181614]/22 bg-[#FCFAF5] px-6 py-4 text-sm font-semibold text-[#181614] hover:border-[#181614]/45"
                  >
                    <span>Explore the Bookshelf</span>
                    <ArrowRight size={15} weight="bold" />
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Right 5 Cols: Official Studio Portrait */}
            <Reveal delay={0.14} className="min-w-0 lg:col-span-5">
              <div className="atelier-card overflow-hidden rounded-3xl p-3">
                <div className="aspect-square overflow-hidden rounded-2xl bg-[#181614]">
                  <img
                    src="/images/charles-geer-portrait.jpg"
                    alt="Official studio portrait of author Charles Geer, founder of Uncle Charles Can Help"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-3.5 pb-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7A7165]">
                    Founder &amp; Author
                  </span>
                  <strong className="font-display text-base text-[#181614]">
                    {CLIENT_INFO.authorName} • {CLIENT_INFO.locationLabel}
                  </strong>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===================================================================
          QUOTE & THE 4 KITCHEN-TABLE PRINCIPLES
         =================================================================== */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <Reveal className="min-w-0 lg:col-span-4">
              <div className="atelier-card overflow-hidden rounded-3xl p-3">
                <div className="aspect-square overflow-hidden rounded-2xl bg-[#181614]">
                  <img
                    src="/images/charles-geer-glasses.jpg"
                    alt="Executive studio portrait of author Charles Geer wearing eyeglasses"
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="px-2 pt-3 pb-1 flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#B84A27] font-semibold">
                    The Voice Behind the Books
                  </span>
                  <span className="font-display text-sm font-semibold text-[#181614]">
                    Charles Geer
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="min-w-0 lg:col-span-8">
              <div className="atelier-card rounded-3xl border-l-4 border-l-[#C7903B] p-7 sm:p-10 space-y-4">
                <Quotes size={28} weight="fill" className="text-[#C7903B]" />
                <p className="font-display text-2xl sm:text-3xl italic text-[#181614] leading-snug">
                  “Good help should never feel complicated. Sometimes all it
                  takes is an honest page, twenty quiet minutes, and somebody
                  reminding you that you have more tools than you think.”
                </p>
                <p className="text-sm sm:text-base text-[#524B42] leading-relaxed">
                  Across his Amazon books, Tuesday Porch Letters, and upcoming
                  coaching cohorts, Charles Geer writes for folks who want
                  practical clarity without the fluff—grounded in lived
                  experience and straight-talking respect.
                </p>
                <cite className="block font-mono text-xs not-italic uppercase tracking-[0.18em] text-[#B84A27]">
                  — Charles Geer, Author of Uncle Charles Can Help
                </cite>
              </div>
            </Reveal>
          </div>

          <div className="space-y-8">
            <Reveal className="space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#B84A27]">
                Core Philosophy
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#181614]">
                Four rules behind everything Uncle Charles publishes.
              </h2>
            </Reveal>

            <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PRINCIPLES.map((p) => (
                <StaggerItem
                  key={p.num}
                  className="atelier-card rounded-3xl p-6 sm:p-8 space-y-3"
                >
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#B84A27]">
                    Principle {p.num}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-[#181614]">
                    {p.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#524B42] leading-relaxed">
                    {p.body}
                  </p>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* ===================================================================
          PUBLISHING & MENTORSHIP ROADMAP + SPEAKING CTA
         =================================================================== */}
      <section className="bg-[#121C16] py-20 sm:py-28 text-[#F6F2EA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <Reveal className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#C7903B]">
              The Long View
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.1]">
              Where Uncle Charles Can Help is headed next.
            </h2>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {ROADMAP_STAGES.map((item) => (
              <StaggerItem
                key={item.stage}
                className="atelier-card-dark rounded-3xl p-6 space-y-3"
              >
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C7903B]">
                  {item.stage}
                </span>
                <h3 className="font-display text-xl font-semibold text-[#F6F2EA]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#C9C1B2] leading-relaxed">
                  {item.detail}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* Speaking / Podcast / Interview Banner */}
          <Reveal className="atelier-card-brass rounded-3xl p-6 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#C7903B]">
                <MicrophoneStage size={16} weight="duotone" />
                <span>Podcasts, Book Clubs &amp; Speaking</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F6F2EA]">
                Invite Charles Geer for a conversation or reader Q&amp;A.
              </h3>
              <p className="text-sm text-[#C9C1B2] leading-relaxed">
                Available for podcast interviews, book-club discussions, and
                practical workshops on everyday decision-making and second acts.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/contact"
                className="pressable inline-flex items-center gap-2 rounded-full bg-[#C7903B] px-6 py-3.5 text-sm font-semibold text-[#121C16] hover:bg-[#D7A14E]"
              >
                <span>Contact Charles</span>
                <ArrowRight size={15} weight="bold" />
              </Link>
              <Link
                href="/coaching"
                className="pressable inline-flex items-center gap-2 rounded-full border border-[#F6F2EA]/25 px-5 py-3.5 text-sm font-semibold text-[#F6F2EA] hover:border-[#F6F2EA]/60"
              >
                <Compass size={16} weight="duotone" className="text-[#C7903B]" />
                <span>Courses &amp; Coaching</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

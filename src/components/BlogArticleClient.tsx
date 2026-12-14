"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
} from "@phosphor-icons/react";
import { CLIENT_INFO, type BlogDispatch } from "@/data/siteData";
import { Reveal } from "@/components/MotionPrimitives";
import { useSiteShell } from "@/components/SiteShell";

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function BlogArticleClient({
  post,
  related,
}: {
  post: BlogDispatch;
  related: BlogDispatch[];
}) {
  const { openChapterModal, showToast } = useSiteShell();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<{
    type: "idle" | "error" | "success";
    msg: string;
  }>({ type: "idle", msg: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setStatus({
        type: "error",
        msg: "Please enter a valid email address.",
      });
      return;
    }
    setStatus({
      type: "success",
      msg: `Welcome aboard (${email.trim()})! Chapter 1 & Tuesday dispatches are yours.`,
    });
    showToast("Subscribed to The Tuesday Porch Letter!");
    setEmail("");
  };

  return (
    <article className="py-12 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Back Breadcrumb */}
        <Reveal>
          <Link
            href="/blog"
            className="pressable inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#524B42] hover:text-[#B84A27]"
          >
            <ArrowLeft size={15} weight="bold" />
            <span>Back to All Porch Dispatches</span>
          </Link>
        </Reveal>

        {/* Article Header */}
        <Reveal delay={0.05} className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.15em] text-[#B84A27] font-semibold">
            <span>{post.issue}</span>
            <span className="text-[#7A7165]">•</span>
            <span>{post.category}</span>
            <span className="text-[#7A7165]">•</span>
            <span className="text-[#524B42]">{post.readTime}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-[#181614]">
            {post.title}
          </h1>

          <p className="text-base sm:text-xl text-[#524B42] leading-relaxed">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#181614]/12 text-xs text-[#7A7165]">
            <span>
              Written by{" "}
              <strong className="text-[#181614]">{CLIENT_INFO.authorName}</strong>
            </span>
            <span className="font-mono">{post.pairedLabel}</span>
          </div>
        </Reveal>

        {/* Hero Cover Photo */}
        <Reveal delay={0.1}>
          <div className="atelier-card overflow-hidden rounded-3xl p-2.5">
            <div className="aspect-[16/9] overflow-hidden rounded-2xl bg-[#181614]">
              <img
                src={post.coverImage}
                alt={post.coverAlt}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </Reveal>

        {/* Essay Prose */}
        <Reveal delay={0.14} className="space-y-6 text-base sm:text-lg text-[#3A352F] leading-[1.8]">
          {post.paragraphs.map((para, idx) => (
            <p
              key={idx}
              className={
                idx === 0
                  ? "first-letter:float-left first-letter:mr-3.5 first-letter:font-display first-letter:text-6xl first-letter:font-bold first-letter:leading-[0.86] first-letter:text-[#B84A27]"
                  : ""
              }
            >
              {para}
            </p>
          ))}

          {/* Kitchen-Table Rule Callout */}
          <blockquote className="my-8 rounded-2xl border-l-4 border-[#C7903B] bg-[#ECE5D7]/75 p-6 font-display text-xl italic text-[#181614]">
            “{post.takeawayRule}”
          </blockquote>
        </Reveal>

        {/* In-Article Perforated Lead Capture Ticket + Book CTA */}
        <Reveal className="reader-ticket rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]">
            <span className="text-[#524B42]">Reader Pass • Free Subscription</span>
            <span className="text-[#B84A27]">Includes Chapter 1 Free</span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#181614]">
            Enjoyed this note? Get Uncle Charles’s Tuesday Porch Letter.
          </h2>
          <p className="text-sm text-[#524B42] max-w-2xl">
            Join the reader list so you never miss a weekly dispatch, upcoming
            Amazon book launch, or Founding Reader coaching invite.
          </p>

          <div className="ticket-divider my-4" aria-hidden="true" />

          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col sm:flex-row gap-2.5"
          >
            <label htmlFor="article-lead-email" className="sr-only">
              Email address
            </label>
            <input
              id="article-lead-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your best email address..."
              className="min-w-0 flex-1 rounded-xl border border-[#181614]/22 bg-white px-4 py-3 text-sm text-[#181614] placeholder:text-[#7A7165] focus:border-[#121C16] focus:outline-none"
            />
            <button
              type="submit"
              className="pressable shrink-0 rounded-xl bg-[#B84A27] px-6 py-3 text-sm font-semibold text-[#FCF9F3] hover:bg-[#9E3B1C]"
            >
              Send Chapter 1 + Letters
            </button>
          </form>

          {status.msg && (
            <p
              role="status"
              aria-live="polite"
              className={`text-xs font-semibold ${
                status.type === "error" ? "text-[#B84A27]" : "text-[#194D33]"
              }`}
            >
              {status.msg}
            </p>
          )}

          <div className="pt-3 flex flex-wrap items-center gap-3">
            <a
              href={CLIENT_INFO.amazonUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable inline-flex items-center gap-2 rounded-full bg-[#121C16] px-5 py-2.5 text-xs font-semibold text-[#F6F2EA]"
            >
              <span>Order Book One on Amazon</span>
              <ArrowUpRight size={14} weight="bold" />
            </a>
            <button
              type="button"
              onClick={openChapterModal}
              className="pressable inline-flex items-center gap-1.5 rounded-full border border-[#181614]/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#181614]"
            >
              <BookOpenText size={15} weight="duotone" className="text-[#B84A27]" />
              <span>Preview Chapter 1</span>
            </button>
          </div>
        </Reveal>

        {/* Related Dispatches */}
        <div className="pt-6 border-t border-[#181614]/12 space-y-5">
          <h3 className="font-display text-2xl font-semibold text-[#181614]">
            More Dispatches from the Porch
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/blog/${item.slug}`}
                className="atelier-card hover-lift rounded-2xl p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#B84A27]">
                    {item.issue} • {item.category}
                  </span>
                  <h4 className="font-display text-lg font-semibold text-[#181614] leading-snug">
                    {item.title}
                  </h4>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#121C16]">
                  <span>Read Dispatch</span>
                  <ArrowRight size={13} weight="bold" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

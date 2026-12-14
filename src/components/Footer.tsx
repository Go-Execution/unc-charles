"use client";

import React from "react";
import Link from "next/link";
import { CLIENT_INFO } from "@/data/siteData";

export function Footer({
  onOpenChapter,
}: {
  onOpenChapter: () => void;
}) {
  return (
    <footer className="w-full max-w-full overflow-x-clip bg-[#0E1511] text-[#F6F2EA] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row justify-between gap-10 pb-10 border-b border-[#F6F2EA]/10">
          <div className="max-w-md space-y-3">
            <Link href="/" className="inline-flex items-center gap-3">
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
            </Link>
            <p className="text-sm text-[#C9C1B2] leading-relaxed">
              Books on Amazon, upcoming follow-up volumes, honest weekly field
              notes, and practical courses and coaching on the horizon.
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
                Pages
              </p>
              <ul className="space-y-2 text-[#C9C1B2]">
                <li>
                  <Link href="/" className="hover:text-[#F6F2EA] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/books" className="hover:text-[#F6F2EA] transition-colors">
                    Books on Amazon
                  </Link>
                </li>
                <li>
                  <Link href="/coaching" className="hover:text-[#F6F2EA] transition-colors">
                    Courses &amp; Coaching
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-[#F6F2EA] transition-colors">
                    The Porch Blog
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C7903B]">
                Reader Hub
              </p>
              <ul className="space-y-2 text-[#C9C1B2]">
                <li>
                  <Link href="/about" className="hover:text-[#F6F2EA] transition-colors">
                    About Charles Geer
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#F6F2EA] transition-colors">
                    Contact &amp; Mailbag
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenChapter}
                    className="text-left hover:text-[#F6F2EA] transition-colors"
                  >
                    Read Chapter 1 Free
                  </button>
                </li>
                <li>
                  <a
                    href={CLIENT_INFO.amazonUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F6F2EA] transition-colors"
                  >
                    Amazon Author Store ↗
                  </a>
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
            Official Author &amp; Mentorship Platform • GoExecution
          </p>
        </div>
      </div>
    </footer>
  );
}

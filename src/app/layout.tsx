import type { Metadata } from "next";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/fraunces/wght-italic.css";
import "@fontsource-variable/outfit";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-mono/600.css";
import "./globals.css";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: {
    default: "Uncle Charles Can Help | Books, Dispatches & Guidance by Charles Geer",
    template: "%s | Uncle Charles Can Help",
  },
  description:
    "Official home of Uncle Charles Can Help by author Charles Geer. Explore Book One on Amazon, upcoming book releases, practical weekly field notes, and early-access courses & coaching.",
  openGraph: {
    title: "Uncle Charles Can Help | By Charles Geer",
    description:
      "Books on Amazon, practical weekly dispatches, and upcoming courses & coaching from Charles Geer.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased selection:bg-[#B84A27] selection:text-[#FCF9F3]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-lg focus:bg-[#121C16] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#F6F2EA]"
        >
          Skip to main content
        </a>

        {/* Fixed pointer-events-none paper grain overlay (zero scroll repaint cost) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 opacity-[0.028]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
        />

        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}

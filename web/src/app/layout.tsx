import type { Metadata } from "next";
import { NOW_SCRIPT } from "@/lib/seasons";
import { Alegreya, Alegreya_Sans, Jomolhari, Marcellus } from "next/font/google";
import { MotionRoot } from "@/components/motion-root";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

// Headings: Marcellus, a flared face with the feel of lettering cut into
// stone or timber.
const display = Marcellus({
  variable: "--font-marcellus",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

// Body text: Alegreya Sans, a calm humanist face with calligraphic roots.
const body = Alegreya_Sans({
  variable: "--font-alegreya-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

// Verses: Alegreya, the calligraphic serif that Alegreya Sans was drawn
// beside, so the two read as one hand.
const verse = Alegreya({
  variable: "--font-alegreya",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

// Dzongkha: Jomolhari, a typeface made for Dzongkha and named after the
// mountain on Bhutan's northern border. Only the Tibetan-script letters are
// loaded, and only when a page contains them.
const dzongkha = Jomolhari({
  variable: "--font-dzongkha",
  subsets: ["tibetan"],
  weight: "400",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "DrukJourneys: a year of journeys in Bhutan",
    template: "%s | DrukJourneys",
  },
  description:
    "Journeys through Bhutan's year: spring and autumn tshechus, the green monsoon and the winter cranes, with a licensed local guide on every trip.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the script below adds data-now and the js class to <html> before React loads.
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${verse.variable} ${dzongkha.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: NOW_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-40 focus:bg-paper focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <MotionRoot />
      </body>
    </html>
  );
}

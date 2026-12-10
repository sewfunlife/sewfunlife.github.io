import type { Metadata, Viewport } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import RevealScript from "@/components/RevealScript";
import ThemeScript from "@/components/ThemeScript";
import { heroAsset, isPrivatePreview, site } from "@/lib/content";
import { archivo, syne } from "@/lib/fonts";
import "./globals.css";

// Reuse an already published course cover; do not expose draft media.
const shareCover = heroAsset("paracord-drink-carrier");

export const metadata: Metadata = {
  metadataBase: new URL(site.seo.url || "https://example.com"),
  title: {
    default: site.seo.siteName,
    template: `%s — ${site.name}`,
  },
  description: site.seo.description,
  applicationName: site.seo.siteName,
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: "website",
    siteName: site.seo.siteName,
    title: site.seo.siteName,
    description: site.seo.description,
    url: site.seo.url || undefined,
    images: shareCover
      ? [{ url: shareCover.src, alt: "編織飲料提帶" }]
      : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.siteName,
    description: site.seo.description,
    images: shareCover ? [{ url: shareCover.src, alt: "編織飲料提帶" }] : undefined,
  },
  robots: { index: !isPrivatePreview, follow: !isPrivatePreview },
};

export const viewport: Viewport = {
  themeColor: "#f6f7f8",
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="zh-Hant"
      data-theme="light"
      suppressHydrationWarning
      className={`no-js ${syne.variable} ${archivo.variable}`}
    >
      <head>
        <ThemeScript />
        <RevealScript />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-bone focus:px-4 focus:py-2 focus:text-[length:var(--text-meta)] focus:font-semibold focus:tracking-widest focus:text-ink focus:uppercase"
        >
          跳至主要內容
        </a>
        {isPrivatePreview && (
          <aside className="border-b border-line bg-bone px-4 py-2 text-center text-sm font-semibold text-ink">
            私人課程預覽｜未上架，課程資訊僅供審閱
          </aside>
        )}
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}

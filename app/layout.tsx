import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TEDxVeritasUniversity 2.0 · Hidden Gaps",
  description:
    "Official website for TEDxVeritasUniversity 2.0. Exploring the theme 'Hidden Gaps' — there is always something beyond what we see.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth bg-black text-[#F2EFE9]">
      <body className="bg-black text-[#F2EFE9] antialiased min-h-screen selection:bg-[var(--tedx-red)] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:right-4 focus:z-60 focus:px-4 focus:py-2 focus:bg-[var(--tedx-red)] focus:text-white focus:font-mono focus:text-xs"
        >
          Skip to main content
        </a>
        <main id="main-content" tabIndex={-1} className="outline-none">
          {children}
        </main>
      </body>
    </html>
  );
}

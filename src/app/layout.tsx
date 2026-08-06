import type { Metadata, Viewport } from "next";
import { AppShell } from "@/components/app-shell";
import { LanguageProvider } from "@/components/language-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Lexora — учите слова и говорите увереннее",
    template: "%s | Lexora",
  },
  description:
    "Удобное приложение для изучения иностранных слов и регулярного повторения.",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Lexora",
    statusBarStyle: "black",
  },
  other: {
    google: "notranslate",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#07132f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" translate="no" suppressHydrationWarning>
      <body>
        <LanguageProvider><AppShell>{children}</AppShell></LanguageProvider>
      </body>
    </html>
  );
}

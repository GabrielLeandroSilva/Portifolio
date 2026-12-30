import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { MotionProvider } from "@/src/components/providers/motion-provider";
import { ThemeProviders } from "@/src/components/providers/theme-provider";

const imbue = localFont({
  src: "../fonts/imbue-400.woff2",
  weight: "400",
  variable: "--font-imbue",
  display: "swap",
});

const albert = localFont({
  src: "../fonts/albert-sans-var.woff2",
  weight: "100 900",
  variable: "--font-albert",
  display: "swap",
});

const siteUrl = "https://portifolio-next-js-five.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Gabriel Leandro, front-end e sistemas",
  description:
    "Portfólio de Gabriel Leandro, desenvolvedor front-end e analista de sistemas. Nove projetos com cases de decisão técnica e resultado, código e links.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Gabriel Leandro, front-end e sistemas",
    description:
      "Nove projetos, de uma extensão para VS Code a uma GitHub Action, uma CLI de PWA e um app Android offline — com cases que mostram decisão técnica e resultado.",
    url: "/",
    siteName: "Gabriel Leandro",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Gabriel Leandro — front-end e sistemas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gabriel Leandro, front-end e sistemas",
    description:
      "Nove projetos, de uma extensão para VS Code a uma GitHub Action, uma CLI de PWA e um app Android offline.",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e9e7e0" },
    { media: "(prefers-color-scheme: dark)", color: "#1c1c1c" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${imbue.variable} ${albert.variable}`}
    >
      <body className="bg-bg text-ink antialiased">
        <noscript>
          <style>{`[data-motion]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
        <ThemeProviders>
          <MotionProvider>{children}</MotionProvider>
        </ThemeProviders>
      </body>
    </html>
  );
}

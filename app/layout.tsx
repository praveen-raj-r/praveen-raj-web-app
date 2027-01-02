import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { Fraunces, Inter } from "next/font/google";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const BASE_URL = "https://praveen-raj.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: "Praveen Raj — Frontend Engineer | React & Next.js Developer",
  description:
    "Praveen Raj is a frontend engineer in Chennai building data-heavy, real-time SaaS UIs with React, Next.js and TypeScript. Projects, writing and resume.",
  authors: [{ name: "Praveen Raj" }],
  verification: {
    google: "nosYX6tKm-AWWpD_Pkktfaq2Cg1XxWcZn3UzSk8WxFw",
  },
  openGraph: {
    type: "website",
    url: BASE_URL,
    siteName: "Praveen Raj",
    title: "Praveen Raj — Frontend Engineer",
    description:
      "Frontend engineer from Chennai building modern, high-performance web experiences with React, TypeScript, and Tailwind CSS.",
    images: [{ url: "/og", width: 1200, height: 630, alt: "Praveen Raj — Frontend Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Praveen Raj — Frontend Engineer",
    description:
      "Frontend engineer from Chennai building modern, high-performance web experiences with React, TypeScript, and Tailwind CSS.",
    images: ["/og"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${fraunces.variable} ${inter.variable}`}>
      <head>
        <link rel="icon" href="/favicon.png" />
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var t=localStorage.getItem('vite-ui-theme');var d=!t||t==='system'?window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light':t;document.documentElement.classList.add(d)}catch(e){}})()` }} />
      </head>
      <body suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

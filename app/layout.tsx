import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Neuro Tools — Tools & Workflows for Neuroscience and Psychology Students",
    template: "%s | Neuro Tools",
  },
  description:
    "Practical, tested guides to the best tools and workflows for neuroscience and psychology students — by a working researcher.",
  metadataBase: new URL("https://neuro-tools.vercel.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Neuro Tools",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/*
           ______                            __
          / ____/___  ____ ___  ____  __  __/ /____  _____
         / /   / __ \/ __ `__ \/ __ \/ / / / __/ _ \/ ___/
        / /___/ /_/ / / / / / / /_/ / /_/ / /_/  __/ /
        \____/\____/_/ /_/ /_/ .___/\__,_/\__/\___/_/
                            /_/
                Created with Perplexity Computer
                https://www.perplexity.ai/computer
        */}
        <meta name="generator" content="Perplexity Computer" />
        <meta name="author" content="Perplexity Computer" />
        <meta property="og:see_also" content="https://www.perplexity.ai/computer" />
        <link rel="author" href="https://www.perplexity.ai/computer" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

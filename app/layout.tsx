import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// Optimize Google Fonts natively
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

// Viewport configuration handled separately per Next.js standards
export const viewport: Viewport = {
  themeColor: "#172B36",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://neuralflow-ai.vercel.app"),
  title: "NeuralFlow AI — Intelligent Data Automation Platform",
  description:
    "Automate complex data pipelines with AI. Real-time processing, multi-source integration, and predictive analytics for enterprise teams.",
  keywords: [
    "AI automation",
    "data pipeline",
    "machine learning",
    "enterprise analytics",
    "intelligent automation",
    "data platform",
  ],
  authors: [{ name: "NeuralFlow AI" }],
  creator: "NeuralFlow AI",
  publisher: "NeuralFlow AI",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://neuralflow-ai.vercel.app",
    siteName: "NeuralFlow AI",
    title: "NeuralFlow AI — Intelligent Data Automation Platform",
    description:
      "Automate complex data pipelines with AI. Real-time processing, multi-source integration, and predictive analytics for enterprise teams.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "NeuralFlow AI — Intelligent Data Automation Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NeuralFlow AI — Intelligent Data Automation Platform",
    description:
      "Automate complex data pipelines with AI. Real-time processing and predictive analytics for enterprise teams.",
    images: ["/og-image.png"],
    creator: "@neuralflowai",
  },
  alternates: {
    canonical: "https://neuralflow-ai.vercel.app",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

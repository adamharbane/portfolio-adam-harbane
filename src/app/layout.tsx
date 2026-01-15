import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Adam Harbane - Full Stack Developer | Portfolio",
  description: "Portfolio d'Adam Harbane, développeur full-stack alternant chez Acensi. Spécialisé en React, Next.js, TypeScript et Node.js. Découvrez mes projets et mon expérience professionnelle.",
  keywords: ["développeur full-stack", "React", "Next.js", "TypeScript", "Node.js", "portfolio", "développeur web", "Acensi"],
  authors: [{ name: "Adam Harbane" }],
  creator: "Adam Harbane",
  openGraph: {
    title: "Adam Harbane - Full Stack Developer",
    description: "Portfolio d'Adam Harbane, développeur full-stack alternant chez Acensi",
    url: "https://adamharbane.dev",
    siteName: "Adam Harbane Portfolio",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adam Harbane - Full Stack Developer",
    description: "Portfolio d'Adam Harbane, développeur full-stack alternant chez Acensi",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                document.documentElement.classList.add('dark');
                localStorage.setItem('theme', 'dark');
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0a0a] text-white`}
      >
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}

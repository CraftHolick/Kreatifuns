import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SuppressAbortError } from "@/components/suppress-abort-error";
import { LanguageProvider } from "@/components/language-context";
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,700&display=swap" rel="stylesheet" />
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kreatifuns | Premium Creative Agency",
  description: "Kreatifuns Studio helps businesses grow through Social Media Management, Branding, Photography, and Content Creation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        <SuppressAbortError />
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}


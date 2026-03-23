import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EditBridge | Premium Managed Video Editor Hiring",
  description: "Hire the right editor, faster. EditBridge connects you with top-tier video editors curated precisely for your niche, style, and budget.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased dark flex flex-col`}>
      <body className="min-h-full flex flex-col flex-1 bg-background text-foreground selection:bg-primary/20 selection:text-primary-foreground">
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

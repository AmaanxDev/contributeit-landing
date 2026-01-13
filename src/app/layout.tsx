import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "ContributeIt - Keep 100% of What You Earn | Freelancer Platform",
  description:
    "A collaborative platform for freelancers with zero commission. Pay only when you succeed. Join our community of graphic designers and video editors.",
  keywords: [
    "freelancer platform",
    "zero commission",
    "graphic design",
    "video editing",
    "freelance marketplace",
    "ContributeIt",
  ],
  authors: [{ name: "ContributeIt" }],
  openGraph: {
    title: "ContributeIt - Keep 100% of What You Earn",
    description:
      "Zero commission freelancer platform. Pay only when you succeed.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "ContributeIt - Keep 100% of What You Earn",
    description:
      "Zero commission freelancer platform. Pay only when you succeed.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Providers from "./providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ProtoLaunch — Free AI Concept Preview of Your App Idea",
  description:
    "Get a working AI-generated prototype of your app idea in 24 hours. Free. No commitment. See your vision come to life before investing in development.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} bg-[#050510] text-zinc-200 antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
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
    <html lang="en" className={jakarta.variable}>
      <body className={`${jakarta.className} bg-[#030014] text-gray-200 antialiased noise`}>
        {children}
      </body>
    </html>
  );
}

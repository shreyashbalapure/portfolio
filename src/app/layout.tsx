import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shreyash Balapure | Software Developer",
  description: "Portfolio of Shreyash Balapure, a full-stack software developer with expertise in React, Next.js, Angular, .NET, and SQL.",
  keywords: "Shreyash Balapure, portfolio, software developer, full stack, react, nextjs, angular, .NET",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased text-slate-50 selection:bg-fuchsia-500/30 selection:text-fuchsia-200`}
      >
        <div className="relative flex min-h-screen flex-col">
          <div className="flex-1 w-full flex flex-col items-center">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}

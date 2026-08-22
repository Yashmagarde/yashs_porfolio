import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yash Magarde — Developer & Creative Technologist",
  description:
    "Portfolio of Yash Magarde, a Computer Science Engineering student and developer building modern web applications, AI-powered products, and creative visual experiences.",
  keywords: [
    "Yash Magarde",
    "Portfolio",
    "Software Engineer",
    "Computer Science Student",
    "React Developer",
    "Next.js",
    "AI Developer",
    "SENSAI AI",
    "Frontend Developer",
    "Bhopal",
  ],
  authors: [{ name: "Yash Magarde" }],
  openGraph: {
    title: "Yash Magarde — Developer & Creative Technologist",
    description:
      "Building digital experiences that are simple, useful, and memorable.",
    url: "https://yashmagarde.com",
    siteName: "Yash Magarde Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yash Magarde — Developer & Creative Technologist",
    description:
      "Building digital experiences that are simple, useful, and memorable.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} scroll-smooth`}>
      <body className="antialiased bg-[#FAFAFA] text-[#111111] selection:bg-indigo-100 selection:text-indigo-950 min-h-screen relative">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}

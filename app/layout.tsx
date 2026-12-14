import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ORIVEL — Where Fashion Meets Expression",
  description:
    "Explore a contemporary fashion collection designed to blend modern trends with timeless comfort, crafted for the confident.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${interTight.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#0b0d0a] font-sans text-[#0b0d0a] antialiased overflow-x-clip">
        {children}
      </body>
    </html>
  );
}

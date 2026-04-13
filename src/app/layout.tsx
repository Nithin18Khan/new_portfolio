import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google"; // Import the specialized loader
import "./globals.css";

// Configure the font
const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-inter-tight", // This creates a CSS variable
});

export const metadata: Metadata = {
  title: "Nithin Khan SS - Portfolio",
  description: "I design digital experiences that just work—smooth, intuitive, and easy on the eyes.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body 
        className={`${interTight.variable} bg-black text-white antialiased font-sans selection:bg-red-500/30`}
      >
        {children}
      </body>
    </html>
  );
}
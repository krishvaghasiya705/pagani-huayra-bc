import type { Metadata, Viewport } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-orbitron",
  display: "swap",
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-rajdhani",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PAGANI HUAYRA BC · MACCHINA VOLANTE",
  description: "Experience the ultimate aerodynamic mastery, Carbotanium architecture, and V12 mechanics of the Pagani Huayra BC Macchina Volante in Awwwards-grade high-DPI scrollytelling.",
  authors: [{ name: "Pagani Automobili", url: "https://www.pagani.com" }],
  keywords: ["Pagani", "Huayra BC", "Macchina Volante", "Supercar", "V12 AMG", "Carbotanium", "Scrollytelling"],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${orbitron.variable} ${rajdhani.variable} antialiased bg-white text-near-black selection:bg-pagani-red selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}

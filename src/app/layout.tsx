import type { Metadata } from "next";
import Link from "next/link";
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
  title: "Nature's Haven",
  description: "A serene nature-themed website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <header className="bg-green-600 text-white p-4 flex items-center justify-between">
          <div className="flex items-center">
            <svg className="w-8 h-8 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 2L13 8H7L10 2Z M10 18L7 12H13L10 18Z M2 10L8 7V13L2 10Z M18 10L12 13V7L18 10Z"/>
            </svg>
            <h1 className="text-xl font-bold">Nature's Haven</h1>
          </div>
          <nav className="flex space-x-4">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/about" className="hover:underline">About</Link>
            <Link href="/contact" className="hover:underline">Contact</Link>
          </nav>
        </header>
        <main className="min-h-screen">
          {children}
        </main>
        <footer className="bg-green-100 text-stone-600 p-4 text-center">
          <p>&copy; 2025 Nature's Haven. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}

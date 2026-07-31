import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { getAllProjects } from "@/lib/queries";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CAMKD Archive — Cara Aku Marah Kepada Dunia",
  description: "Arsip digital dan dokumentasi karya CAMKD Projects.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Mengambil data karya langsung dari Sanity secara asynchronous
  const projects = await getAllProjects();

  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-neutral-100 min-h-screen flex flex-col`}
      >
        <Navbar projects={projects} />
        <main className="flex-grow">{children}</main>
        <footer className="border-t border-neutral-900 py-8 text-center text-xs text-neutral-600">
          © {new Date().getFullYear()} CAMKD PROJECTS. All Rights Reserved.
        </footer>
      </body>
    </html>
  );
}

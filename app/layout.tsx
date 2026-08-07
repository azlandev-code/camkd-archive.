import type { Metadata } from "next";
import { Stoke } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { getAllProjects } from "@/lib/queries";

const stoke = Stoke({
  weight: ["300", "400"],
  subsets: ["latin"],
  variable: "--font-stoke",
  display: "swap",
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
  const projects = await getAllProjects();

  return (
    <html lang="id" className={stoke.variable}>
      <body className="antialiased bg-[#13181F] text-[#F9F1ED] min-h-screen flex flex-col font-paramount selection:bg-[#F9F1ED] selection:text-[#13181F]">
        <Navbar projects={projects} />
        <main className="flex-grow">{children}</main>
        {/* FOOTER: Part of Sandwich Framing (#F9F1ED background with #13181F text) */}
        <footer className="bg-[#F9F1ED] text-[#13181F] py-6 px-6 text-center text-[13px] font-paramount border-t border-[#F9F1ED]">
          © {new Date().getFullYear()} CAMKD PROJECTS. All Rights Reserved.
        </footer>
      </body>
    </html>
  );
}

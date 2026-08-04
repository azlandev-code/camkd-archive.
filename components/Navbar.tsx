"use client";

import { useState } from "react";
import Link from "next/link";
import { CAMKDProject } from "../types/archive";

interface NavbarProps {
  projects: CAMKDProject[];
}

export default function Navbar({ projects }: NavbarProps) {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  // Kategori tetap sesuai keputusan sidang
  const categories = ["Design Graphic", "Short Video", "Cerita Pendek"];

  return (
    <header className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b border-neutral-800 text-neutral-200">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand / Logo */}
        <Link
          href="/"
          className="font-serif text-lg tracking-widest uppercase hover:text-white transition"
        >
          CAMKD Archive
        </Link>

        {/* Navigation Items */}
        <nav className="flex items-center space-x-8 text-sm tracking-wide">
          {/* Menu Beranda Baru */}
          <Link href="/" className="hover:text-white transition">
            Beranda
          </Link>
          <Link href="/about" className="hover:text-white transition">
            Tentang
          </Link>
          <Link href="/biography" className="hover:text-white transition">
            Biografi
          </Link>

          {/* Dynamic Dropdowns per Medium/Category */}
          {categories.map((category) => {
            const categoryProjects = projects.filter(
              (p) => p.category === category,
            );

            return (
              <div
                key={category}
                className="relative group py-5"
                onMouseEnter={() => setActiveDropdown(category)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="flex items-center space-x-1 hover:text-white transition cursor-pointer">
                  <span>{category}</span>
                  <span className="text-xs opacity-50">▾</span>
                </button>

                {/* Dropdown Menu */}
                {activeDropdown === category && (
                  <div className="absolute top-full left-0 w-80 bg-neutral-950 border border-neutral-800 rounded-sm shadow-xl p-4 space-y-4 z-50">
                    {categoryProjects.length > 0 ? (
                      categoryProjects.map((project) => (
                        <Link
                          key={project._id}
                          href={`/archive/${project.slug}`}
                          className="block group/item transition hover:bg-neutral-900 p-2 rounded"
                        >
                          <div className="flex items-baseline justify-between">
                            <span className="font-medium text-neutral-100 group-hover/item:text-blue-400 transition">
                              {project.title}
                            </span>
                            <span className="text-xs text-neutral-500 font-mono">
                              ({project.year})
                            </span>
                          </div>
                          {project.taglineDropdown && (
                            <p className="text-xs text-neutral-400 mt-1 italic line-clamp-2">
                              "{project.taglineDropdown}"
                            </p>
                          )}
                        </Link>
                      ))
                    ) : (
                      <p className="text-xs text-neutral-600 italic p-2">
                        Belum ada karya diarsipkan.
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

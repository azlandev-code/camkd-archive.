"use client";

import { useState } from "react";
import Link from "next/link";
import { CAMKDProject } from "../types/archive";

interface NavbarProps {
  projects: CAMKDProject[];
}

export default function Navbar({ projects }: NavbarProps) {
  const [isMainMenuOpen, setIsMainMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [hoveredProject, setHoveredProject] = useState<CAMKDProject | null>(
    null,
  );

  // Mengekstrak daftar kategori unik secara dinamis dari data karya Sanity
  const categories = Array.from(new Set(projects.map((p) => p.category)));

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
          <Link href="/" className="hover:text-white transition">
            Beranda
          </Link>
          <Link href="/about" className="hover:text-white transition">
            Tentang
          </Link>
          <Link href="/biography" className="hover:text-white transition">
            Biografi
          </Link>

          {/* NESTED DROPDOWN: Masterpieces of CAMKD */}
          <div
            className="relative py-5"
            onMouseEnter={() => setIsMainMenuOpen(true)}
            onMouseLeave={() => {
              setIsMainMenuOpen(false);
              setActiveCategory(null);
              setHoveredProject(null);
            }}
          >
            <button className="flex items-center space-x-1 font-serif text-neutral-100 hover:text-white transition cursor-pointer">
              <span>Masterpieces of CAMKD</span>
              <span className="text-xs opacity-50">▾</span>
            </button>

            {/* FLYOUT TINGKAT 1: List Medium / Kategori (Perubahan: Rata Kanan 'right-0') */}
            {isMainMenuOpen && (
              <div className="absolute top-full right-0 w-56 bg-neutral-950 border border-neutral-800 rounded-sm shadow-2xl py-2 z-50">
                {categories.length > 0 ? (
                  categories.map((category) => {
                    const categoryProjects = projects.filter(
                      (p) => p.category === category,
                    );

                    return (
                      <div
                        key={category}
                        className="relative group/item"
                        onMouseEnter={() => setActiveCategory(category)}
                      >
                        <div
                          className={`flex items-center justify-between px-4 py-2.5 text-xs font-medium cursor-pointer transition ${
                            activeCategory === category
                              ? "bg-neutral-900 text-white"
                              : "text-neutral-400 hover:text-white"
                          }`}
                        >
                          <span className="text-[10px] opacity-40">◂</span>
                          <span>{category}</span>
                        </div>

                        {/* FLYOUT TINGKAT 2: List Karya (Perubahan: Mekar ke Kiri 'right-full mr-0.5') */}
                        {activeCategory === category && (
                          <div className="absolute top-0 right-full w-72 bg-neutral-950 border border-neutral-800 rounded-sm shadow-2xl py-2 mr-0.5 z-50">
                            {categoryProjects.map((project) => (
                              <div
                                key={project._id}
                                className="relative"
                                onMouseEnter={() => setHoveredProject(project)}
                                onMouseLeave={() => setHoveredProject(null)}
                              >
                                <Link
                                  href={`/archive/${project.slug}`}
                                  className="block px-4 py-2 text-xs text-neutral-300 hover:bg-neutral-900 hover:text-white transition truncate text-right"
                                >
                                  {project.title}{" "}
                                  <span className="text-neutral-500 font-mono">
                                    ({project.year})
                                  </span>
                                </Link>

                                {/* TOOLTIP: Secuil Konteks Naratif (Perubahan: Mekar ke Kiri 'right-full mr-2') */}
                                {hoveredProject?._id === project._id &&
                                  project.taglineDropdown && (
                                    <div className="absolute right-full top-0 mr-2 w-64 p-3 bg-neutral-900 border border-neutral-700 rounded text-[11px] text-neutral-300 italic shadow-xl z-50 pointer-events-none text-left">
                                      <p className="font-mono text-[9px] uppercase tracking-wider text-neutral-500 not-italic mb-1">
                                        Secuil Konteks
                                      </p>
                                      "{project.taglineDropdown}"
                                    </div>
                                  )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <p className="text-xs text-neutral-600 italic px-4 py-2 text-right">
                    Belum ada karya diarsipkan.
                  </p>
                )}
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}

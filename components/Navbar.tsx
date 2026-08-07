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

  const categories = Array.from(new Set(projects.map((p) => p.category)));

  return (
    <header className="sticky top-0 z-50 bg-[#F9F1ED] text-[#13181F] border-b border-[#13181F]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand / Logo */}
        <Link
          href="/"
          className="font-stoke text-lg tracking-widest uppercase hover:opacity-80 transition"
        >
          CAMKD Archive
        </Link>

        {/* Navigation Items */}
        <nav className="flex items-center space-x-8 text-[13px] tracking-wide font-paramount-medium">
          <Link href="/" className="hover:opacity-75 transition">
            Beranda
          </Link>
          <Link href="/about" className="hover:opacity-75 transition">
            Tentang
          </Link>
          <Link href="/biography" className="hover:opacity-75 transition">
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
            <button className="flex items-center space-x-1 font-stoke hover:opacity-75 transition cursor-pointer">
              <span>Masterpieces of CAMKD</span>
              <span className="text-[10px] opacity-60">▾</span>
            </button>

            {/* FLYOUT TINGKAT 1: List Medium */}
            {isMainMenuOpen && (
              <div className="absolute top-full right-0 w-56 bg-[#F9F1ED] text-[#13181F] border border-[#13181F] rounded-none py-2 z-50">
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
                          className={`flex items-center justify-between px-4 py-2.5 text-[13px] font-paramount-medium cursor-pointer transition ${
                            activeCategory === category
                              ? "bg-[#13181F] text-[#F9F1ED]"
                              : "text-[#13181F] hover:bg-[#13181F]/10"
                          }`}
                        >
                          <span className="text-[10px] opacity-40">◂</span>
                          <span>{category}</span>
                        </div>

                        {/* FLYOUT TINGKAT 2: List Karya */}
                        {activeCategory === category && (
                          <div className="absolute top-0 right-full w-72 bg-[#F9F1ED] text-[#13181F] border border-[#13181F] rounded-none py-2 mr-0.5 z-50">
                            {categoryProjects.map((project) => (
                              <div
                                key={project._id}
                                className="relative"
                                onMouseEnter={() => setHoveredProject(project)}
                                onMouseLeave={() => setHoveredProject(null)}
                              >
                                <Link
                                  href={`/archive/${project.slug}`}
                                  className="block px-4 py-2 text-[13px] font-paramount text-[#13181F] hover:bg-[#13181F] hover:text-[#F9F1ED] transition truncate text-right"
                                >
                                  {project.title}{" "}
                                  <span className="opacity-60">
                                    ({project.year})
                                  </span>
                                </Link>

                                {/* TOOLTIP: Secuil Konteks */}
                                {hoveredProject?._id === project._id &&
                                  project.taglineDropdown && (
                                    <div className="absolute right-full top-0 mr-2 w-64 p-3 bg-[#13181F] text-[#F9F1ED] border border-[#F9F1ED] rounded-none text-[13px] font-paramount-italic shadow-none z-50 pointer-events-none text-left">
                                      <p className="text-[10px] font-paramount-bold uppercase tracking-wider text-[#F9F1ED]/60 not-italic mb-1">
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
                  <p className="text-[13px] font-paramount-italic opacity-60 px-4 py-2 text-right">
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

import Link from "next/link";
import Image from "next/image";
import { getAllProjects } from "@/lib/queries";
import { urlFor } from "@/lib/sanity";

export default async function HomePage() {
  const projects = await getAllProjects();

  // Ambil 1 karya paling akhir diarsipkan
  const latestProject = projects.length > 0 ? projects[0] : null;

  return (
    <div className="max-w-5xl mx-auto px-6 py-16 text-neutral-200">
      {/* HERO SECTION */}
      <section className="text-center space-y-6 max-w-3xl mx-auto pt-8 pb-12">
        <h1 className="text-4xl md:text-6xl font-serif tracking-tight text-white">
          Cara Aku Marah Kepada Dunia
        </h1>
        <p className="text-lg md:text-xl text-neutral-400 font-serif italic">
          "Marah di sini berarti tetap hidup, tetap berkarya."
        </p>

        <p className="text-sm md:text-base text-neutral-400 leading-relaxed max-w-2xl mx-auto pt-2">
          Arsip digital dan dokumen eksistensial atas batin yang enggan
          berteriak. Sebuah ruang sunyi di mana ketidakberdayaan, isolasi, dan
          amarah dieksekusi menjadi artefak visual—lahir dari alasan, bukan
          sekadar hiasan.
        </p>

        {/* Jembatan Tautan Inline Menuju Halaman 'Tentang' */}
        <p className="text-xs text-neutral-500 font-serif pt-4">
          Mengenal lebih jauh alasan mengapa ruang ini dibangun? Selusuri
          manifesto lengkap di halaman{" "}
          <Link
            href="/about"
            className="text-neutral-200 underline underline-offset-4 hover:text-white transition"
          >
            Tentang
          </Link>{" "}
          proyek ini.
        </p>
      </section>

      {/* HERO VISUAL CONTAINER (Inspirasi Edvard Munch) */}
      <section className="my-8">
        <div className="relative w-full h-[50vh] md:h-[65vh] bg-neutral-950 border border-neutral-900 rounded overflow-hidden flex items-center justify-center">
          {latestProject &&
          latestProject.galleryImages &&
          latestProject.galleryImages.length > 0 ? (
            <Image
              src={urlFor(latestProject.galleryImages[0]).url()}
              alt="Hero Visual CAMKD Projects - The Silent Pressure"
              fill
              className="object-contain p-4"
              priority
            />
          ) : (
            <div className="text-center space-y-2">
              <span className="text-4xl">🔵</span>
              <p className="text-xs font-mono text-neutral-600">
                CAMKD HERO VISUAL
              </p>
            </div>
          )}
        </div>
      </section>

      <hr className="border-neutral-900 my-16" />

      {/* SECTION KARYA TERBARU (Dinamis — 1 Karya Paling Baru) */}
      {latestProject ? (
        <section className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-xs uppercase font-mono tracking-widest text-neutral-500">
              KARYA TERBARU
            </h2>
            <span className="text-xs text-neutral-600 font-mono">
              {latestProject.year}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center bg-neutral-950 p-8 border border-neutral-900 rounded">
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-500">
                {latestProject.category}
              </span>
              <h3 className="text-2xl md:text-3xl font-serif text-white">
                {latestProject.title}
              </h3>

              {latestProject.subheading && (
                <p className="text-sm italic text-neutral-400 font-serif">
                  "{latestProject.subheading}"
                </p>
              )}

              {/* Teks Ringkasan Naratif Dinamis (Fallback ke taglineDropdown jika mainConcept kosong) */}
              <p className="text-xs text-neutral-400 leading-relaxed line-clamp-4">
                {latestProject.mainConcept || latestProject.taglineDropdown}
              </p>

              <div className="pt-4">
                <Link
                  href={`/archive/${latestProject.slug}`}
                  className="inline-block text-xs uppercase font-mono tracking-widest text-white border-b border-neutral-600 hover:border-white pb-1 transition"
                >
                  BUKA ARSIP KARYA →
                </Link>
              </div>
            </div>

            {/* Thumbnail Poster Karya Terbaru */}
            {latestProject.galleryImages &&
              latestProject.galleryImages.length > 0 && (
                <div className="relative h-80 w-full bg-neutral-900 overflow-hidden rounded border border-neutral-800">
                  <Image
                    src={urlFor(latestProject.galleryImages[0]).url()}
                    alt={latestProject.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
          </div>
        </section>
      ) : (
        <div className="text-center py-12 text-xs text-neutral-600 font-mono">
          Belum ada karya yang diarsipkan.
        </div>
      )}
    </div>
  );
}

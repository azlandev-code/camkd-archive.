import Link from "next/link";
import Image from "next/image";
import { getAllProjects } from "@/lib/queries";
import { urlFor } from "@/lib/sanity";

export default async function HomePage() {
  const projects = await getAllProjects();
  const latestProject = projects.length > 0 ? projects[0] : null;

  return (
    <div className="max-w-4xl mx-auto px-6 py-16 text-[#F9F1ED]">
      {/* HERO SECTION */}
      <section className="text-center space-y-6 max-w-2xl mx-auto pt-4 pb-8">
        <h1 className="text-[34px] md:text-[52px] font-stoke tracking-tight text-[#F9F1ED] leading-tight">
          Cara Aku Marah Kepada Dunia
        </h1>
        <p className="text-[20px] font-stoke opacity-80">
          "Marah di sini berarti tetap hidup, tetap berkarya."
        </p>

        <p className="text-[16px] font-paramount leading-relaxed opacity-90 max-w-xl mx-auto pt-2">
          Arsip digital dan dokumen eksistensial atas batin yang enggan
          berteriak. Sebuah ruang sunyi di mana ketidakberdayaan, isolasi, dan
          amarah dieksekusi menjadi artefak visual—lahir dari alasan, bukan
          sekadar hiasan.
        </p>

        {/* Jembatan Tautan Inline */}
        <p className="text-[13px] font-paramount opacity-70 pt-2">
          Mengenal lebih jauh alasan mengapa ruang ini dibangun? Selusuri
          manifesto lengkap di halaman{" "}
          <Link
            href="/about"
            className="underline underline-offset-4 font-paramount-bold hover:opacity-100 transition"
          >
            Tentang
          </Link>{" "}
          proyek ini.
        </p>
      </section>

      {/* HERO VISUAL CONTAINER (Zero Rounding, Siku Tajam, Border #F9F1ED) */}
      <section className="my-8">
        <div className="relative w-full h-[45vh] max-h-[480px] min-h-[320px] bg-[#13181F] border border-[#F9F1ED] rounded-none overflow-hidden flex items-center justify-center">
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
              <span className="text-3xl">🔵</span>
              <p className="text-[13px] font-paramount opacity-60">
                CAMKD HERO VISUAL
              </p>
            </div>
          )}
        </div>
      </section>

      <hr className="border-[#F9F1ED]/20 my-16" />

      {/* SECTION KARYA TERBARU */}
      {latestProject ? (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-[13px] font-paramount-bold uppercase tracking-widest opacity-60">
              KARYA TERBARU
            </h2>
            <span className="text-[13px] font-paramount opacity-60">
              {latestProject.year}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-[#13181F] p-8 border border-[#F9F1ED] rounded-none">
            <div className="space-y-4">
              <span className="text-[13px] font-paramount-bold uppercase tracking-widest opacity-60">
                {latestProject.category}
              </span>
              <h3 className="text-[26px] font-stoke text-[#F9F1ED]">
                {latestProject.title}
              </h3>

              {latestProject.subheading && (
                <p className="text-[16px] font-paramount-italic opacity-80">
                  "{latestProject.subheading}"
                </p>
              )}

              <p className="text-[13px] font-paramount leading-relaxed opacity-80 line-clamp-3">
                {latestProject.mainConcept || latestProject.taglineDropdown}
              </p>

              <div className="pt-2">
                <Link
                  href={`/archive/${latestProject.slug}`}
                  className="inline-block text-[13px] font-paramount-bold uppercase tracking-widest text-[#F9F1ED] border-b border-[#F9F1ED] hover:opacity-80 pb-1 transition"
                >
                  BUKA ARSIP KARYA →
                </Link>
              </div>
            </div>

            {/* Thumbnail Poster Karya Terbaru */}
            {latestProject.galleryImages &&
              latestProject.galleryImages.length > 0 && (
                <div className="relative h-64 w-full bg-[#13181F] overflow-hidden rounded-none border border-[#F9F1ED]/40">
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
        <div className="text-center py-12 text-[13px] font-paramount opacity-50">
          Belum ada karya yang diarsipkan.
        </div>
      )}
    </div>
  );
}

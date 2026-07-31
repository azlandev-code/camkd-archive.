import Link from "next/link";
import Image from "next/image";
import { getAllProjects } from "@/lib/queries";
import { urlFor } from "@/lib/sanity";

export default async function HomePage() {
  const projects = await getAllProjects();
  const latestProject = projects.length > 0 ? projects[0] : null;

  return (
    <div className="max-w-5xl mx-auto px-6 py-20 text-neutral-200">
      {/* Introduction Hero Section */}
      <section className="text-center space-y-6 max-w-3xl mx-auto py-12">
        <h1 className="text-4xl md:text-6xl font-serif tracking-tight text-white">
          Cara Aku Marah Kepada Dunia
        </h1>
        <p className="text-lg md:text-xl text-neutral-400 font-serif italic">
          "Marah di sini berarti tetap hidup, tetap berkarya."
        </p>
        <p className="text-sm text-neutral-500 leading-relaxed max-w-xl mx-auto">
          Arsip digital dan dokumentasi reflektif karya AZLANISM PICTURES.
          Sebuah ruang sunyi tempat setiap karya lahir dari alasan, bukan
          sekadar hiasan.
        </p>
      </section>

      <hr className="border-neutral-900 my-16" />

      {/* Featured / Latest Project Section */}
      {latestProject && (
        <section className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-xs uppercase font-mono tracking-widest text-neutral-500">
              Karya Terbaru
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
              {latestProject.mainConcept && (
                <p className="text-xs text-neutral-400 line-clamp-3 leading-relaxed">
                  {latestProject.mainConcept}
                </p>
              )}
              <div className="pt-2">
                <Link
                  href={`/archive/${latestProject.slug}`}
                  className="inline-block text-xs uppercase font-mono tracking-widest text-white border-b border-neutral-600 hover:border-white pb-1 transition"
                >
                  Buka Arsip Karya →
                </Link>
              </div>
            </div>

            {/* Thumbnail Preview */}
            {latestProject.galleryImages &&
              latestProject.galleryImages.length > 0 && (
                <div className="relative h-72 w-full bg-neutral-900 overflow-hidden rounded border border-neutral-800">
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
      )}
    </div>
  );
}

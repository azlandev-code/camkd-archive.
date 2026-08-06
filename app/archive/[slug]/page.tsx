import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/lib/queries";
import ImageCarousel from "@/components/ImageCarousel";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ArchiveDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="max-w-4xl mx-auto px-6 py-12 text-neutral-200">
      {/* Header Karya */}
      <header className="border-b border-neutral-800 pb-8 text-center">
        <p className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-2">
          {project.category} — {project.year}{" "}
          {project.releaseDate && `(${project.releaseDate})`}
        </p>
        <h1 className="text-3xl md:text-5xl font-serif tracking-tight text-white mb-3">
          {project.title}
        </h1>
        {project.subheading && (
          <p className="text-lg text-neutral-400 italic font-serif">
            "{project.subheading}"
          </p>
        )}
      </header>

      {/* Galeri Gambar (Carousel) */}
      <ImageCarousel
        images={project.galleryImages || []}
        title={project.title}
      />

      {/* TAUTAN EKSTERNAL UNIVERSAL (Hanya Tampil Jika externalLink Terisi di CMS) */}
      {project.externalLink && (
        <div className="mt-8 text-center">
          <a
            href={project.externalLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-neutral-300 border border-neutral-800 bg-neutral-950 px-5 py-3 rounded hover:bg-neutral-900 hover:text-white hover:border-neutral-700 transition"
          >
            <span>
              {project.externalLinkLabel || "Kunjungi Platform Asli →"}
            </span>
          </a>
        </div>
      )}

      {/* Seksi Naratif Pendukung */}
      <section className="mt-12 space-y-10 border-t border-neutral-900 pt-10 text-sm leading-relaxed">
        {/* Konsep Utama */}
        {project.mainConcept && (
          <div>
            <h2 className="text-xs uppercase font-mono tracking-widest text-neutral-500 mb-2">
              Konsep Utama
            </h2>
            <p className="text-neutral-300 whitespace-pre-line">
              {project.mainConcept}
            </p>
          </div>
        )}

        {/* Tema */}
        {project.themes && project.themes.length > 0 && (
          <div>
            <h2 className="text-xs uppercase font-mono tracking-widest text-neutral-500 mb-2">
              Tema
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.themes.map((theme, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 bg-neutral-900 text-neutral-400 rounded text-xs border border-neutral-800"
                >
                  #{theme}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Prinsip Visual & Naratif */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
          {project.visualPrinciples && (
            <div className="bg-neutral-950 p-5 rounded border border-neutral-900">
              <h3 className="text-xs uppercase font-mono tracking-widest text-neutral-500 mb-2">
                Prinsip Visual
              </h3>
              <p className="text-neutral-400 text-xs leading-normal">
                {project.visualPrinciples}
              </p>
            </div>
          )}

          {project.narrativePrinciples && (
            <div className="bg-neutral-950 p-5 rounded border border-neutral-900">
              <h3 className="text-xs uppercase font-mono tracking-widest text-neutral-500 mb-2">
                Prinsip Naratif
              </h3>
              <p className="text-neutral-400 text-xs leading-normal">
                {project.narrativePrinciples}
              </p>
            </div>
          )}
        </div>
      </section>
    </article>
  );
}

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
    <article className="max-w-4xl mx-auto px-6 py-12 text-[#F9F1ED]">
      {/* Header Karya */}
      <header className="border-b border-[#F9F1ED]/20 pb-8 text-center">
        <p className="text-[13px] font-paramount-bold uppercase tracking-widest text-[#F9F1ED]/60 mb-2">
          {project.category} — {project.year}{" "}
          {project.releaseDate && `(${project.releaseDate})`}
        </p>
        <h1 className="text-[34px] md:text-[52px] font-stoke tracking-tight text-[#F9F1ED] mb-3 leading-tight">
          {project.title}
        </h1>
        {project.subheading && (
          <p className="text-[20px] text-[#F9F1ED]/80 font-paramount-italic">
            "{project.subheading}"
          </p>
        )}
      </header>

      {/* Galeri Gambar (Carousel) */}
      <ImageCarousel
        images={project.galleryImages || []}
        title={project.title}
      />

      {/* TAUTAN EKSTERNAL UNIVERSAL */}
      {project.externalLink && (
        <div className="mt-8 text-center">
          <a
            href={project.externalLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 text-[13px] font-paramount-bold uppercase tracking-widest text-[#F9F1ED] border border-[#F9F1ED] bg-[#13181F] px-6 py-3 rounded-none hover:bg-[#F9F1ED] hover:text-[#13181F] transition"
          >
            <span>
              {project.externalLinkLabel || "Kunjungi Platform Asli →"}
            </span>
          </a>
        </div>
      )}

      {/* Seksi Naratif Pendukung */}
      <section className="mt-12 space-y-10 border-t border-[#F9F1ED]/20 pt-10 text-[16px] font-paramount leading-relaxed">
        {/* Konsep Utama */}
        {project.mainConcept && (
          <div>
            <h2 className="text-[13px] font-paramount-bold uppercase tracking-widest text-[#F9F1ED]/60 mb-2">
              Konsep Utama
            </h2>
            <p className="text-[#F9F1ED]/90 whitespace-pre-line">
              {project.mainConcept}
            </p>
          </div>
        )}

        {/* Tema */}
        {project.themes && project.themes.length > 0 && (
          <div>
            <h2 className="text-[13px] font-paramount-bold uppercase tracking-widest text-[#F9F1ED]/60 mb-2">
              Tema
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.themes.map((theme, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-[#13181F] text-[#F9F1ED]/80 rounded-none text-[13px] font-paramount border border-[#F9F1ED]/30"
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
            <div className="bg-[#13181F] p-6 rounded-none border border-[#F9F1ED]/30">
              <h3 className="text-[13px] font-paramount-bold uppercase tracking-widest text-[#F9F1ED]/60 mb-2">
                Prinsip Visual
              </h3>
              <p className="text-[#F9F1ED]/80 text-[13px] leading-normal font-paramount">
                {project.visualPrinciples}
              </p>
            </div>
          )}

          {project.narrativePrinciples && (
            <div className="bg-[#13181F] p-6 rounded-none border border-[#F9F1ED]/30">
              <h3 className="text-[13px] font-paramount-bold uppercase tracking-widest text-[#F9F1ED]/60 mb-2">
                Prinsip Naratif
              </h3>
              <p className="text-[#F9F1ED]/80 text-[13px] leading-normal font-paramount">
                {project.narrativePrinciples}
              </p>
            </div>
          )}
        </div>
      </section>
    </article>
  );
}

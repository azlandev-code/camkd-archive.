export default function AboutPage() {
  return (
    <article className="max-w-3xl mx-auto px-6 py-16 text-neutral-300 space-y-12">
      <header className="border-b border-neutral-800 pb-8">
        <h1 className="text-3xl md:text-4xl font-serif text-white mb-2">
          Tentang CAMKD Projects
        </h1>
        <p className="text-sm text-neutral-500 font-mono">
          Cara Aku Marah Kepada Dunia — AZLANISM PICTURES
        </p>
      </header>

      <section className="space-y-6 text-sm leading-relaxed text-neutral-400">
        <p className="text-base text-neutral-200">
          <strong>CAMKD (Cara Aku Marah Kepada Dunia)</strong> bukan sekadar
          portofolio atau pameran visual. Ini adalah proyek reflektif tentang
          bertahan hidup lewat karya.
        </p>
        <p>
          Dalam semesta ini, "marah" bukan diartikan sebagai amarah merusak,
          melainkan sebuah keputusan berani untuk tetap hidup, merespons
          keadaan, dan menolak diam dengan cara terus berkarya.
        </p>
      </section>

      {/* Nilai Inti */}
      <section className="space-y-4 pt-6 border-t border-neutral-900">
        <h2 className="text-xs uppercase font-mono tracking-widest text-neutral-500">
          Nilai Inti
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-xs font-serif">
          <div className="p-4 bg-neutral-950 border border-neutral-900 rounded">
            Honesty
          </div>
          <div className="p-4 bg-neutral-950 border border-neutral-900 rounded">
            Humanity
          </div>
          <div className="p-4 bg-neutral-950 border border-neutral-900 rounded">
            Simplicity
          </div>
          <div className="p-4 bg-neutral-950 border border-neutral-900 rounded">
            Observation
          </div>
          <div className="p-4 bg-neutral-950 border border-neutral-900 rounded">
            Detail
          </div>
          <div className="p-4 bg-neutral-950 border border-neutral-900 rounded">
            Consistency
          </div>
        </div>
      </section>
    </article>
  );
}

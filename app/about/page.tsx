import Link from "next/link";

export default function AboutPage() {
  const coreValues = [
    {
      title: "Honesty",
      subtitle: "Bukan pencitraan, melainkan pengakuan.",
      description:
        "Setiap karya memotret kondisi batin, luka, dan ketidakberdayaan secara jujur tanpa dipoles oleh romantisisme atau kepura-puraan.",
    },
    {
      title: "Humanity",
      subtitle: "Empati di tengah keheningan.",
      description:
        "Mengangkat kisah-kisah sunyi, kerapuhan, dan perjuangan bertahan hidup yang sering kali terabaikan oleh perayaan popularitas dunia.",
    },
    {
      title: "Simplicity",
      subtitle: "Kekuatan dalam keheningan.",
      description:
        "Menyampaikan pesan eksistensial yang dalam melalui arsitektur visual yang tenang, bersih, dan bebas dari riuh hiasan yang tidak perlu.",
    },
    {
      title: "Observation",
      subtitle: "Melihat apa yang tak terlihat.",
      description:
        "Karya lahir dari proses mengamati dinamika batin dan interaksi sosial secara jeli, menjadikan detail-detail kecil sebagai bahasa cerita.",
    },
    {
      title: "Detail",
      subtitle: "Makna pada setiap sudut.",
      description:
        "Tidak ada garis, kode, simbol, maupun kata yang hadir secara kebetulan. Setiap elemen visual dapat dipertanggungjawabkan filosofinya.",
    },
    {
      title: "Consistency",
      subtitle: "Keputusan untuk terus hadir.",
      description:
        "Dedikasi penuh untuk terus berkarya dan bangkit secara berkala, membuktikan bahwa marah yang paling mematikan adalah konsistensi dalam mencipta.",
    },
  ];

  return (
    <article className="max-w-4xl mx-auto px-6 py-16 text-neutral-300 space-y-16">
      {/* 1. HEADER SECTION (Identity Anchor) */}
      <header className="border-b border-neutral-800 pb-8 text-center md:text-left">
        <h1 className="text-3xl md:text-5xl font-serif text-white mb-3">
          Tentang CAMKD Projects
        </h1>
        <p className="text-xs md:text-sm text-neutral-500 font-mono tracking-wide">
          Cara Aku Marah Kepada Dunia
        </p>
      </header>

      {/* 2. PEMBUKA (Manifesto Proyek) */}
      <section className="space-y-6 text-sm md:text-base leading-relaxed text-neutral-300 font-serif">
        <p className="text-lg md:text-xl text-neutral-100 font-medium leading-relaxed">
          <strong>CAMKD (Cara Aku Marah Kepada Dunia)</strong> bukan sekadar
          portofolio atau pameran visual. Ini adalah proyek reflektif tentang
          bertahan hidup dan bangkit lewat karya.
        </p>
        <p className="text-neutral-400">
          Dalam semesta ini, "marah" tidak diartikan sebagai ledakan destruktif
          atau agresi merusak, melainkan sebuah keputusan berani untuk menolak
          diam. Ketika dunia, ekspektasi sosial, dan tekanan sekitar terus
          mengintimidasi, proyek ini lahir sebagai wadah untuk merespons
          keadaan—membuktikan keberadaan, dan mendedikasikan waktu untuk terus
          bangkit dari keterpurukan.
        </p>
      </section>

      <hr className="border-neutral-900" />

      {/* 3. SECTION BARU: ASAL-USUL CAMKD (Genesis of Resistance) */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xs uppercase font-mono tracking-widest text-neutral-500">
            ASAL-USUL PROYEK
          </h2>
          <span className="text-xs font-mono text-neutral-600">
            02 FEBRUARI 2026
          </span>
        </div>

        <div className="bg-neutral-950 p-8 border border-neutral-900 rounded space-y-4">
          <h3 className="text-xl md:text-2xl font-serif text-white">
            Lahir dari Kebutuhan untuk Bersuara
          </h3>

          <div className="space-y-4 text-xs md:text-sm text-neutral-400 leading-relaxed font-sans">
            <p>
              <strong className="text-neutral-200">02 Februari 2026</strong>{" "}
              ditetapkan sebagai titik balik ditempanya proyek ini. CAMKD
              PROJECTS lahir bukan dari perencanaan bisnis atau strategi konten
              yang dingin, melainkan dari dorongan batin murni yang menuntut
              saluran ekspresi.
            </p>
            <p>
              Tersebab rasa terintimidasi oleh suara-suara berisik di luar sana,
              berkarya menjadi satu-satunya bahasa perlawanan yang paling
              elegan. Daripada tenggelam dalam pasivitas, setiap desain, narasi,
              dan artefak visual di dalam arsip ini diciptakan untuk berkata
              kepada dunia:{" "}
              <em>bahwa aku ada, aku mampu, dan aku menolak untuk menyerah.</em>
            </p>
          </div>
        </div>
      </section>

      <hr className="border-neutral-900" />

      {/* 4. SECTION NILAI INTI (Core Values Deconstructed) */}
      <section className="space-y-8">
        <h2 className="text-xs uppercase font-mono tracking-widest text-neutral-500">
          NILAI INTI
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {coreValues.map((value) => (
            <div
              key={value.title}
              className="p-6 bg-neutral-950 border border-neutral-900 rounded space-y-3 hover:border-neutral-800 transition"
            >
              <div className="flex items-baseline justify-between border-b border-neutral-900 pb-2">
                <h3 className="text-lg font-serif text-white">{value.title}</h3>
              </div>
              <p className="text-xs font-serif italic text-neutral-300">
                "{value.subtitle}"
              </p>
              <p className="text-xs text-neutral-400 leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <hr className="border-neutral-900" />

      {/* 5. SECTION BARU: CTA PENUTUP (Inline Navigation) */}
      <section className="space-y-6 text-center py-6">
        <h2 className="text-xs uppercase font-mono tracking-widest text-neutral-500">
          EKSPLORASI ARSIP
        </h2>

        <p className="text-lg md:text-xl font-serif italic text-neutral-300 max-w-2xl mx-auto">
          "Setiap karya di dalam ruang ini adalah artefak dari proses belajar
          bertahan."
        </p>

        <p className="text-xs md:text-sm text-neutral-400 font-serif pt-2">
          Selusuri jejak-jejak perlawanan visual di dalam{" "}
          <Link
            href="/"
            className="text-neutral-100 underline underline-offset-4 hover:text-white transition font-sans font-medium"
          >
            Arsip Karya
          </Link>{" "}
          atau kenali lebih dekat sosok di balik layar pada halaman{" "}
          <Link
            href="/biography"
            className="text-neutral-100 underline underline-offset-4 hover:text-white transition font-sans font-medium"
          >
            Biografi
          </Link>
          .
        </p>
      </section>
    </article>
  );
}

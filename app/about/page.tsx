import Link from "next/link";
import Image from "next/image";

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
    <article className="max-w-4xl mx-auto px-6 py-16 text-[#F9F1ED] space-y-16">
      {/* 1. HEADER SECTION */}
      <header className="border-b border-[#F9F1ED]/20 pb-8 text-center md:text-left">
        <h1 className="text-[34px] md:text-[52px] font-stoke text-[#F9F1ED] mb-2 leading-tight">
          Tentang CAMKD Projects
        </h1>
        <p className="text-[13px] text-[#F9F1ED]/60 font-paramount tracking-wide">
          Cara Aku Marah Kepada Dunia — AZLANISM PICTURES
        </p>
      </header>

      {/* 2. SECTION BARU: EMBLEM & FILOSOFI LOGO (Artefak Utama) */}
      <section className="space-y-8">
        <h2 className="text-[13px] font-paramount-bold uppercase tracking-widest opacity-60">
          EMBLEM & IDENTITAS VISUAL
        </h2>

        <div className="bg-[#13181F] p-8 border border-[#F9F1ED] rounded-none grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Tampilan Visual Logo w-40 hingga w-56 */}
          <div className="md:col-span-1 flex justify-center">
            <div className="relative w-100 h-100 md:w-100 md:h-100 p-2">
              <Image
                src="/logo.png"
                alt="Logo CAMKD Projects — The Many Skins"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

          {/* Uraian Filosofis Logo dari Master Writer */}
          <div className="md:col-span-2 space-y-4 font-paramount">
            <h3 className="text-[20px] font-stoke text-[#F9F1ED]">
              The Many Skins: Topeng, Warna, dan Kebisingan Batin
            </h3>

            <p className="text-[13px] md:text-[16px] text-[#F9F1ED]/90 leading-relaxed">
              Logo CAMKD PROJECTS bukan sekadar simbol dekoratif; ia adalah
              cermin dari identitas yang berlapis-lapis.
            </p>

            <ul className="space-y-3 text-[13px] text-[#F9F1ED]/80 leading-relaxed pt-1">
              <li className="flex items-start space-x-2">
                <span className="text-[#F9F1ED] font-paramount-bold">•</span>
                <span>
                  <strong className="text-[#F9F1ED] font-paramount-bold">
                    Topeng & Abstraksi Figur:
                  </strong>{" "}
                  Merepresentasikan{" "}
                  <em className="font-paramount-italic">The Many Skins</em>
                  —peran-peran dan topeng emosional yang harus dipakai seseorang
                  ketika berhadapan dengan ekspektasi dunia luar.
                </span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-[#F9F1ED] font-paramount-bold">•</span>
                <span>
                  <strong className="text-[#F9F1ED] font-paramount-bold">
                    Eksplosivitas Warna dalam Batas Hitam:
                  </strong>{" "}
                  Kontras warna-warni yang terkurung di dalam garis batas hitam
                  tegas melambangkan hiruk-pikuk pikiran yang berisik di dalam,
                  namun tetap ditahan secara tenang, teratur, dan dingin di
                  luar.
                </span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-[#F9F1ED] font-paramount-bold">•</span>
                <span>
                  <strong className="text-[#F9F1ED] font-paramount-bold">
                    Dua Mata Pengamat:
                  </strong>{" "}
                  Tatapan mata yang tajam dan tak berkedip menandai nilai{" "}
                  <em className="font-paramount-italic">Observation</em>—terus
                  mengamati dunia, membaca keadaan, dan merekam luka sebelum
                  mengeksekusinya menjadi karya.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <hr className="border-[#F9F1ED]/20" />

      {/* 3. PEMBUKA (Manifesto Proyek) */}
      <section className="space-y-6 text-[16px] leading-relaxed text-[#F9F1ED]/90 font-paramount">
        <p className="text-[20px] text-[#F9F1ED] font-paramount-medium leading-relaxed">
          <strong className="font-paramount-bold">
            CAMKD (Cara Aku Marah Kepada Dunia)
          </strong>{" "}
          bukan sekadar portofolio atau pameran visual. Ini adalah proyek
          reflektif tentang bertahan hidup dan bangkit lewat karya.
        </p>
        <p className="opacity-80">
          Dalam semesta ini, "marah" tidak diartikan sebagai ledakan destruktif
          atau agresi merusak, melainkan sebuah keputusan berani untuk menolak
          diam. Ketika dunia, ekspektasi sosial, dan tekanan sekitar terus
          mengintimidasi, proyek ini lahir sebagai wadah untuk merespons
          keadaan—membuktikan keberadaan, dan mendedikasikan waktu untuk terus
          bangkit dari keterpurukan.
        </p>
      </section>

      <hr className="border-[#F9F1ED]/20" />

      {/* 4. ASAL-USUL CAMKD */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-[13px] font-paramount-bold uppercase tracking-widest opacity-60">
            ASAL-USUL PROYEK
          </h2>
          <span className="text-[13px] font-paramount opacity-60">
            02 FEBRUARI 2026
          </span>
        </div>

        <div className="bg-[#13181F] p-8 border border-[#F9F1ED] rounded-none space-y-4">
          <h3 className="text-[26px] font-stoke text-[#F9F1ED]">
            Lahir dari Kebutuhan untuk Bersuara
          </h3>

          <div className="space-y-4 text-[13px] md:text-[16px] text-[#F9F1ED]/80 leading-relaxed font-paramount">
            <p>
              <strong className="text-[#F9F1ED] font-paramount-bold">
                02 Februari 2026
              </strong>{" "}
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
              <em className="font-paramount-italic">
                bahwa aku ada, aku mampu, dan aku menolak untuk menyerah.
              </em>
            </p>
          </div>
        </div>
      </section>

      <hr className="border-[#F9F1ED]/20" />

      {/* 5. NILAI INTI */}
      <section className="space-y-8">
        <h2 className="text-[13px] font-paramount-bold uppercase tracking-widest opacity-60">
          NILAI INTI
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {coreValues.map((value) => (
            <div
              key={value.title}
              className="p-6 bg-[#13181F] border border-[#F9F1ED] rounded-none space-y-3 hover:border-[#F9F1ED]/70 transition"
            >
              <div className="border-b border-[#F9F1ED]/20 pb-2">
                <h3 className="text-[20px] font-stoke text-[#F9F1ED]">
                  {value.title}
                </h3>
              </div>
              <p className="text-[13px] font-paramount-italic opacity-90">
                "{value.subtitle}"
              </p>
              <p className="text-[13px] font-paramount opacity-80 leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <hr className="border-[#F9F1ED]/20" />

      {/* 6. CTA PENUTUP */}
      <section className="space-y-6 text-center py-6">
        <h2 className="text-[13px] font-paramount-bold uppercase tracking-widest opacity-60">
          EKSPLORASI ARSIP
        </h2>

        <p className="text-[20px] font-stoke opacity-90 max-w-2xl mx-auto">
          "Setiap karya di dalam ruang ini adalah artefak dari proses belajar
          bertahan."
        </p>

        <p className="text-[13px] font-paramount opacity-80 pt-2">
          Selusuri jejak-jejak perlawanan visual di dalam{" "}
          <Link
            href="/"
            className="underline underline-offset-4 font-paramount-bold hover:opacity-100 transition"
          >
            Arsip Karya
          </Link>{" "}
          atau kenali lebih dekat sosok di balik layar pada halaman{" "}
          <Link
            href="/biography"
            className="underline underline-offset-4 font-paramount-bold hover:opacity-100 transition"
          >
            Biografi
          </Link>
          .
        </p>
      </section>
    </article>
  );
}

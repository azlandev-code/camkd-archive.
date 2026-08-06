import Link from "next/link";

export default function BiographyPage() {
  const infoboxData = [
    { label: "Nama", value: "Azlan" },
    {
      label: "Etimologi",
      value: 'Berasal dari kata "Aslan" (Singa) — Kekuatan, Keberanian, Tekad',
    },
    { label: "Asal", value: "Kalimantan Barat, Indonesia" },
    {
      label: "Peran",
      value: "Multimedia Creator & Film Director Aspirant",
    },
    { label: "Tahun Aktif", value: "2021 – Sekarang" },
    { label: "Latar Keluarga", value: "-" },
  ];

  const mediumEvolution = [
    {
      number: "01",
      title: "Fotografi (Titik Awal)",
      description:
        "Fotografi adalah akar dari segala hal yang kubuat hari ini. Aku mencintai proses mengabadikan momen. Foto-foto lama—bahkan yang dianggap orang lain tidak berguna atau cacat—tetap kusimpan dengan rapi. Karena bagiku, setiap bingkai gambar selalu memiliki nilai dan alasan untuk ada.",
    },
    {
      number: "02",
      title: "Videografi & Short Film",
      description:
        "Dari foto diam, aku beranjak mengeksplorasi gambar bergerak. Berawal dari keisengan (gabut), aku mulai menyusun shot video dan film pendek sederhana. Di sini aku mulai menyelaraskan visual, lagu, dan makna teks menjadi satu napas cerita.",
    },
    {
      number: "03",
      title: "Eksplorasi Desain Grafis & Disiplin Belajar",
      description:
        "Momen transisi setelah lulus SMK menuju dunia perkuliahan menjadi kawah candradimuka. Aku menyusun jadwal belajar mandiri setiap minggu untuk mendalami film dan desain. Dari sana, lahir proyek Azlanism—sebuah komitmen ekstrem di mana aku mewajibkan diriku membuat satu desain setiap hari tanpa terputus selama satu tahun penuh.",
    },
    {
      number: "04",
      title: "Galeri Sabtu",
      description:
        "Sebagai turunan dari Azlanism, aku menginisiasi Galeri Sabtu, sebuah ruang eksperimen mingguan tempat aku menciptakan komik, majalah, infografis, hingga video singkat dengan konsep bebas.",
    },
    {
      number: "05",
      title: "CAMKD Projects",
      description:
        "Setelah perjalanan panjang tersebut, seluruh medium—fotografi, desain, videografi, dan teks—melebur menjadi satu wadah utama: CAMKD Projects. Ini bukan sekadar proyek berkarya biasa; ini adalah proyek yang paling ingin kusempurnakan secara utuh dalam hidupku.",
    },
  ];

  return (
    <article className="max-w-4xl mx-auto px-6 py-16 text-neutral-300 space-y-16">
      {/* 1. HEADER SECTION */}
      <header className="border-b border-neutral-800 pb-8">
        <h1 className="text-3xl md:text-5xl font-serif text-white mb-3">
          Biografi
        </h1>
        <p className="text-xs md:text-sm text-neutral-500 font-mono tracking-wide">
          Azlan — Inisiator & Kreator
        </p>
      </header>

      {/* GRID CONTAINER: INFOBOX & BABAK I */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
        {/* INFOBOX (Artefak Ringkas) - Kolom Kanan pada Desktop */}
        <aside className="md:col-span-1 md:order-2 bg-neutral-950 p-6 border border-neutral-900 rounded space-y-4">
          <h2 className="text-xs uppercase font-mono tracking-widest text-neutral-500 border-b border-neutral-900 pb-2">
            ARTEFAK IDENTITAS
          </h2>
          <dl className="space-y-3 text-xs">
            {infoboxData.map((item) => (
              <div key={item.label} className="space-y-0.5">
                <dt className="text-neutral-500 font-mono text-[10px] uppercase tracking-wider">
                  {item.label}
                </dt>
                <dd className="text-neutral-200 font-sans font-medium">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </aside>

        {/* BABAK I: Identitas & Ruang Tumbuh - Kolom Kiri pada Desktop */}
        <section className="md:col-span-2 md:order-1 space-y-6 text-sm md:text-base font-serif leading-relaxed text-neutral-300">
          <h2 className="text-xs uppercase font-mono tracking-widest text-neutral-500 font-sans">
            BABAK I: IDENTITAS & RUANG TUMBUH
          </h2>

          <p>
            Nama "Azlan" bermula dari tempat orang tuaku bekerja di Malaysia,
            sebuah nama yang berakar dari kata <em>"Aslan"</em>—berarti singa,
            sebuah simbolisasi kekuatan, keberanian, dan tekad. Aku tumbuh dan
            dibesarkan di Kalimantan Barat.
          </p>
          <p>
            Mengenal latar belakang keluarga…{" "}
            <strong className="text-white font-mono">-</strong>. Ada hal-hal
            yang kupilih untuk tetap disimpan di ruang paling sunyi, menjadi
            jeda yang tak perlu dijelaskan kepada siapa pun.
          </p>
          <p>
            Sejak dulu, aku menyadari satu kecenderungan dalam diriku: aku suka{" "}
            <em>"membuat hal-hal sederhana menjadi rumit"</em>. Awalnya ini
            terlihat pada kelas 11 SMK ketika aku mengerjakan tugas-tugas
            sekolah. Alih-alih menyelesaikannya secara sekadar ada, aku selalu
            datang dengan persiapan berlebih (<em>well-prepared</em>).
          </p>
          <p>
            Memasuki perkuliahan Informatika, kebiasaan yang tadinya aku kira
            gangguan justru berubah menjadi kekuatan utama. Aku menyadari bahwa
            ketika aku mendedikasikan waktu untuk merumitkan dan membedah
            sesuatu hingga detail terkecil, aku justru membuka banyak pintu
            peluang belajar. Aku tidak pernah ingin terlihat sama seperti orang
            lain; aku ingin membungkus informasi yang biasa saja menjadi artefak
            visual yang memikat dan terkonsep—hingga orang-orang di sekitarku
            menunggu karya apa lagi yang akan lahir.
          </p>
        </section>
      </div>

      <hr className="border-neutral-900" />

      {/* BABAK II: GARIS KETURUNAN MEDIUM */}
      <section className="space-y-8">
        <div className="space-y-2">
          <h2 className="text-xs uppercase font-mono tracking-widest text-neutral-500">
            BABAK II: GARIS KETURUNAN MEDIUM
          </h2>
          <p className="text-xs text-neutral-400 font-serif italic">
            Sumbu perkembangan kreatif dari waktu ke waktu.
          </p>
        </div>

        <div className="space-y-6">
          {mediumEvolution.map((item) => (
            <div
              key={item.number}
              className="p-6 bg-neutral-950 border border-neutral-900 rounded space-y-2 hover:border-neutral-800 transition"
            >
              <div className="flex items-center space-x-3">
                <span className="text-xs font-mono text-neutral-500">
                  [{item.number}]
                </span>
                <h3 className="text-base md:text-lg font-serif text-white">
                  {item.title}
                </h3>
              </div>
              <p className="text-xs md:text-sm text-neutral-400 leading-relaxed font-sans pl-7">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <hr className="border-neutral-900" />

      {/* BABAK III: KEDAMAIAN STOIK & DIALEKTIKA BATIN */}
      <section className="space-y-6 max-w-3xl">
        <h2 className="text-xs uppercase font-mono tracking-widest text-neutral-500">
          BABAK III: KEDAMAIAN STOIK & DIALEKTIKA BATIN
        </h2>

        <div className="space-y-6 text-sm md:text-base font-serif leading-relaxed text-neutral-300">
          <p>
            Ketertarikanku pada filsafat membawaku menemu Stoikisme—sebuah
            ajaran yang kurasa paling relevan untuk bertahan di tengah
            riuk-pikuk zaman modern. Aku bahkan pernah menulis buku catatan
            pribadi berjudul <em>"Cara Menjalani Hidup dengan Stoikisme"</em>.
          </p>
          <p>
            Stoikisme mengajarkanku bahwa seluruh ucapan, penilaian, dan
            pandangan orang lain di luar sana bersifat netral. Tinggal isi
            kepala kita yang menentukan apakah kata-kata itu akan menjadi makian
            atau angin lalu. Ilmu dasar ini menjadi penampar otomatis saat
            pikiranku mulai <em>overthinking</em> atau terintimidasi oleh
            hal-hal yang tidak berada di bawah kendaliku.
          </p>

          {/* Highlight Emas Refleksi Batin */}
          <div className="p-6 bg-neutral-950 border-l-2 border-neutral-400 my-6 space-y-2 italic">
            <p className="text-base md:text-lg text-white">
              "Di luar, aku dikenal sebagai orang yang sangat tertutup dan
              sunyi. Namun kenyataannya:{" "}
              <strong>otakku ini sangat berisik.</strong> Diluarnya sunyi,
              tetapi didalamnya tidak pernah kosong."
            </p>
          </div>

          <p>
            Karena itulah <strong>CAMKD Projects</strong> lahir. Proyek ini
            adalah wadah bagiku untuk mengekspresikan kebisingan batin tersebut.
            Sebuah tempat untuk bercerita secara jujur ketika mulutku enggan
            berucap.
          </p>
        </div>
      </section>

      <hr className="border-neutral-900" />

      {/* BABAK IV: ARAH KE DEPAN & CITA-CITA */}
      <section className="space-y-6 max-w-3xl">
        <h2 className="text-xs uppercase font-mono tracking-widest text-neutral-500">
          BABAK IV: ARAH KE DEPAN & CITA-CITA
        </h2>

        <div className="space-y-6 text-sm md:text-base font-serif leading-relaxed text-neutral-300">
          <p>
            Masa sekarang adalah masa eksplorasi dan eksperimen tanpa
            terburu-buru. Dalam perjalanan akademis, aku mendalami ilmu
            Informatika dengan ketertarikan pada <em>UI/UX Design</em>. Namun
            jika ditanya mengenai dorongan cita-cita paling kuat di dalam
            dadaku, jawabannya selalu sama:{" "}
            <strong>
              menjadi seorang Sutradara Film (<em>Film Director</em>)
            </strong>
            .
          </p>
          <p>
            Salah satu contoh nyata dari dorongan ini terjadi saat semester awal
            perkuliahan. Ketika tugas kuliah Bahasa Inggris hanya meminta
            rekaman dialog sederhana, aku memilih untuk merumitkannya—menyusun
            skenario, mengatur lokasi syuting, bertindak sebagai pengarah
            adegan, hingga proses penyuntingan akhir menjadi sebuah film pendek
            utuh.
          </p>
          <p>
            Aku percaya bahwa CAMKD Projects bukan sekadar portofolio, melainkan
            jembatan panjang yang akan membawaku menuju peluang-peluang
            tersebut. Selagi aku terus konsisten dan tidak menyerah, apa yang
            kuinginkan akan menemukan jalannya.
          </p>
        </div>
      </section>

      <hr className="border-neutral-900" />

      {/* BABAK V: JEMBATAN PENUTUP */}
      <section className="space-y-6 text-center py-6">
        <p className="text-lg md:text-2xl font-serif italic text-white max-w-2xl mx-auto">
          "Pada akhirnya, aku berkarya bukan untuk meminta dimengerti, melainkan
          untuk meninggalkan kesaksian bahwa aku pernah ada dan berjuang."
        </p>

        <p className="text-xs md:text-sm text-neutral-400 font-serif pt-4">
          Selusuri lebih dalam manifesto proyek ini pada halaman{" "}
          <Link
            href="/about"
            className="text-neutral-100 underline underline-offset-4 hover:text-white transition font-sans font-medium"
          >
            Tentang
          </Link>
          , atau saksikan langsung artefak perlawanan visual di dalam{" "}
          <Link
            href="/"
            className="text-neutral-100 underline underline-offset-4 hover:text-white transition font-sans font-medium"
          >
            Arsip Karya
          </Link>
          .
        </p>
      </section>
    </article>
  );
}

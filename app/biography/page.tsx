import Link from "next/link";
import Image from "next/image";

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
    <article className="max-w-4xl mx-auto px-6 py-16 text-[#F9F1ED] space-y-16">
      {/* 1. HEADER SECTION */}
      <header className="border-b border-[#F9F1ED]/20 pb-8">
        <h1 className="text-[34px] md:text-[52px] font-stoke text-[#F9F1ED] mb-3 leading-tight">
          Biografi
        </h1>
        <p className="text-[13px] text-[#F9F1ED]/60 font-paramount tracking-wide">
          Azlan — Inisiator & Kreator
        </p>
      </header>

      {/* GRID CONTAINER: INFOBOX & BABAK I */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
        {/* INFOBOX + FOTO PROFIL (Rasio 4:5, Zero Rounding, Border Siku) */}
        <aside className="md:col-span-1 md:order-2 bg-[#13181F] p-6 border border-[#F9F1ED] rounded-none space-y-6">
          {/* SLOT FOTO PROFIL LENGKAP */}
          <div className="relative w-full aspect-[4/5] bg-[#13181F] border border-[#F9F1ED]/40 rounded-none overflow-hidden flex items-center justify-center">
            <Image
              src="/profile.jpg"
              alt="Foto Profil Azlan"
              fill
              className="object-cover filter contrast-[1.05] brightness-95"
              priority
            />
          </div>

          <div className="space-y-4">
            <h2 className="text-[13px] font-paramount-bold uppercase tracking-widest text-[#F9F1ED]/60 border-b border-[#F9F1ED]/20 pb-2">
              ARTEFAK IDENTITAS
            </h2>
            <dl className="space-y-3 text-[13px]">
              {infoboxData.map((item) => (
                <div key={item.label} className="space-y-0.5">
                  <dt className="text-[#F9F1ED]/50 font-paramount-bold text-[10px] uppercase tracking-wider">
                    {item.label}
                  </dt>
                  <dd className="text-[#F9F1ED] font-paramount">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>

        {/* BABAK I: Identitas & Ruang Tumbuh */}
        <section className="md:col-span-2 md:order-1 space-y-6 text-[16px] font-paramount leading-relaxed text-[#F9F1ED]/90">
          <h2 className="text-[13px] font-paramount-bold uppercase tracking-widest text-[#F9F1ED]/60">
            BABAK I: IDENTITAS & RUANG TUMBUH
          </h2>

          <p>
            Nama "Azlan" bermula dari tempat orang tuaku bekerja di Malaysia,
            sebuah nama yang berakar dari kata{" "}
            <em className="font-paramount-italic">"Aslan"</em>—berarti singa,
            sebuah simbolisasi kekuatan, keberanian, dan tekad. Aku tumbuh dan
            dibesarkan di Kalimantan Barat.
          </p>
          <p>
            Mengenal latar belakang keluarga…{" "}
            <strong className="text-[#F9F1ED] font-paramount-bold">-</strong>.
            Ada hal-hal yang kupilih untuk tetap disimpan di ruang paling sunyi,
            menjadi jeda yang tak perlu dijelaskan kepada siapa pun.
          </p>
          <p>
            Sejak dulu, aku menyadari satu kecenderungan dalam diriku: aku suka{" "}
            <em className="font-paramount-italic">
              "membuat hal-hal sederhana menjadi rumit"
            </em>
            . Awalnya ini terlihat pada kelas 11 SMK ketika aku mengerjakan
            tugas-tugas sekolah. Alih-alih menyelesaikannya secara sekadar ada,
            aku selalu datang dengan persiapan berlebih (
            <em className="font-paramount-italic">well-prepared</em>).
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

      <hr className="border-[#F9F1ED]/20" />

      {/* BABAK II: GARIS KETURUNAN MEDIUM */}
      <section className="space-y-8">
        <div className="space-y-2">
          <h2 className="text-[13px] font-paramount-bold uppercase tracking-widest text-[#F9F1ED]/60">
            BABAK II: GARIS KETURUNAN MEDIUM
          </h2>
          <p className="text-[13px] text-[#F9F1ED]/80 font-paramount-italic">
            Sumbu perkembangan kreatif dari waktu ke waktu.
          </p>
        </div>

        <div className="space-y-6">
          {mediumEvolution.map((item) => (
            <div
              key={item.number}
              className="p-6 bg-[#13181F] border border-[#F9F1ED] rounded-none space-y-2 hover:border-[#F9F1ED]/70 transition"
            >
              <div className="flex items-center space-x-3">
                <span className="text-[13px] font-paramount-bold text-[#F9F1ED]/50">
                  [{item.number}]
                </span>
                <h3 className="text-[20px] font-stoke text-[#F9F1ED]">
                  {item.title}
                </h3>
              </div>
              <p className="text-[13px] text-[#F9F1ED]/80 leading-relaxed font-paramount pl-7">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <hr className="border-[#F9F1ED]/20" />

      {/* BABAK III: KEDAMAIAN STOIK & DIALEKTIKA BATIN */}
      <section className="space-y-6 max-w-3xl">
        <h2 className="text-[13px] font-paramount-bold uppercase tracking-widest text-[#F9F1ED]/60">
          BABAK III: KEDAMAIAN STOIK & DIALEKTIKA BATIN
        </h2>

        <div className="space-y-6 text-[16px] font-paramount leading-relaxed text-[#F9F1ED]/90">
          <p>
            Ketertarikanku pada filsafat membawaku menemu Stoikisme—sebuah
            ajaran yang kurasa paling relevan untuk bertahan di tengah
            riuk-pikuk zaman modern. Aku bahkan pernah menulis buku catatan
            pribadi berjudul{" "}
            <em className="font-paramount-italic">
              "Cara Menjalani Hidup dengan Stoikisme"
            </em>
            .
          </p>
          <p>
            Stoikisme mengajarkanku bahwa seluruh ucapan, penilaian, dan
            pandangan orang lain di luar sana bersifat netral. Tinggal isi
            kepala kita yang menentukan apakah kata-kata itu akan menjadi makian
            atau angin lalu. Ilmu dasar ini menjadi penampar otomatis saat
            pikiranku mulai{" "}
            <em className="font-paramount-italic">overthinking</em> atau
            terintimidasi oleh hal-hal yang tidak berada di bawah kendaliku.
          </p>

          {/* Highlight Refleksi Batin */}
          <div className="p-6 bg-[#13181F] border-l-2 border-[#F9F1ED] rounded-none my-6 space-y-2 font-paramount-italic">
            <p className="text-[20px] font-stoke text-[#F9F1ED]">
              "Di luar, aku dikenal sebagai orang yang sangat tertutup dan
              sunyi. Namun kenyataannya:{" "}
              <strong className="font-paramount-bold">
                otakku ini sangat berisik.
              </strong>{" "}
              Diluarnya sunyi, tetapi didalamnya tidak pernah kosong."
            </p>
          </div>

          <p>
            Karena itulah{" "}
            <strong className="font-paramount-bold">CAMKD Projects</strong>{" "}
            lahir. Proyek ini adalah wadah bagiku untuk mengekspresikan
            kebisingan batin tersebut. Sebuah tempat untuk bercerita secara
            jujur ketika mulutku enggan berucap.
          </p>
        </div>
      </section>

      <hr className="border-[#F9F1ED]/20" />

      {/* BABAK IV: ARAH KE DEPAN & CITA-CITA */}
      <section className="space-y-6 max-w-3xl">
        <h2 className="text-[13px] font-paramount-bold uppercase tracking-widest text-[#F9F1ED]/60">
          BABAK IV: ARAH KE DEPAN & CITA-CITA
        </h2>

        <div className="space-y-6 text-[16px] font-paramount leading-relaxed text-[#F9F1ED]/90">
          <p>
            Masa sekarang adalah masa eksplorasi dan eksperimen tanpa
            terburu-buru. Dalam perjalanan akademis, aku mendalami ilmu
            Informatika dengan ketertarikan pada{" "}
            <em className="font-paramount-italic">UI/UX Design</em>. Namun jika
            ditanya mengenai dorongan cita-cita paling kuat di dalam dadaku,
            jawabannya selalu sama:{" "}
            <strong className="font-paramount-bold">
              menjadi seorang Sutradara Film (
              <em className="font-paramount-bold-italic">Film Director</em>)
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

      <hr className="border-[#F9F1ED]/20" />

      {/* BABAK V: JEMBATAN PENUTUP */}
      <section className="space-y-6 text-center py-6">
        <p className="text-[20px] font-stoke opacity-90 max-w-2xl mx-auto">
          "Pada akhirnya, aku berkarya bukan untuk meminta dimengerti, melainkan
          untuk meninggalkan kesaksian bahwa aku pernah ada dan berjuang."
        </p>

        <p className="text-[13px] font-paramount opacity-80 pt-4">
          Selusuri lebih dalam manifesto proyek ini pada halaman{" "}
          <Link
            href="/about"
            className="underline underline-offset-4 font-paramount-bold hover:opacity-100 transition"
          >
            Tentang
          </Link>
          , atau saksikan langsung artefak perlawanan visual di dalam{" "}
          <Link
            href="/"
            className="underline underline-offset-4 font-paramount-bold hover:opacity-100 transition"
          >
            Arsip Karya
          </Link>
          .
        </p>
      </section>
    </article>
  );
}

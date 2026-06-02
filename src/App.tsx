import { useState, useEffect } from "react";
import heroImg from "./assets/hero-students.jpg";
import practiceImg from "./assets/practice-students.jpg";
import presentationImg from "./assets/presentation-students.jpg";

const WA_NUMBER = "6281235927160";
const WA_MESSAGE = encodeURIComponent(
  "Halo, saya tertarik dengan Program Digital Creative Extraclass. Mohon informasi lebih lanjut."
);
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`;

/* ---------- Icon Library ---------- */
const Icon = {
  Sparkle: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" />
    </svg>
  ),
  Mic: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="9" y="2" width="6" height="12" rx="3" /><path d="M5 10a7 7 0 0 0 14 0" /><path d="M12 19v3" />
    </svg>
  ),
  Palette: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="13.5" cy="6.5" r="1.5" /><circle cx="17.5" cy="10.5" r="1.5" /><circle cx="8.5" cy="7.5" r="1.5" /><circle cx="6.5" cy="12.5" r="1.5" />
      <path d="M12 2a10 10 0 1 0 0 20c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.4-.3-.4-.5-.9-.5-1.4 0-1.1.9-2 2-2h2.4a4 4 0 0 0 4-4A10 10 0 0 0 12 2z" />
    </svg>
  ),
  Rocket: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.8-.8.8-2.2 0-3s-2.2-.8-3 0z" />
      <path d="M12 15l-3-3a22 22 0 0 1 8-11c3 0 6 3 6 6a22 22 0 0 1-11 8z" />
      <path d="M9 12H4s.6-3 2-4 5 0 5 0" /><path d="M12 15v5s3-.6 4-2 0-5 0-5" />
    </svg>
  ),
  Shield: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 2l9 4v6c0 5-3.8 9.7-9 11-5.2-1.3-9-6-9-11V6l9-4z" /><path d="M9 12l2 2 4-4" />
    </svg>
  ),
  Trophy: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z" /><path d="M17 4h3v3a3 3 0 0 1-3 3M7 4H4v3a3 3 0 0 0 3 3" />
    </svg>
  ),
  Target: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />
    </svg>
  ),
  Users: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
    </svg>
  ),
  Phone: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="5" y="2" width="14" height="20" rx="2" /><path d="M12 18h.01" />
    </svg>
  ),
  Briefcase: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  ),
  School: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M3 10l9-5 9 5-9 5-9-5z" /><path d="M6 12v5c0 1 3 3 6 3s6-2 6-3v-5" /><path d="M21 10v6" />
    </svg>
  ),
  Check: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M5 12l5 5L20 7" />
    </svg>
  ),
  Star: (p: any) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8L2 9.3l6.9-1L12 2z" />
    </svg>
  ),
  Whatsapp: (p: any) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M20.5 3.5A11 11 0 0 0 3.6 17.4L2 22l4.7-1.5A11 11 0 1 0 20.5 3.5zM12 20.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-2.8.9.9-2.7-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.2.2-.3.2-.6.1-.3-.1-1.1-.4-2.2-1.4-.8-.7-1.3-1.6-1.5-1.9-.2-.3 0-.4.1-.6l.4-.5.3-.5c0-.2 0-.3-.1-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.2-.9.9-.9 2.2 0 1.3.9 2.5 1.1 2.7.1.2 1.9 2.9 4.6 4.1.6.3 1.1.4 1.5.5.6.2 1.2.2 1.7.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.2-.2-.5-.3z" />
    </svg>
  ),
  Menu: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  ),
  Close: (p: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  ),
};

/* ---------- Navigation ---------- */
function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#tentang", label: "Tentang" },
    { href: "#tema", label: "Tema" },
    { href: "#paket", label: "Paket" },
    { href: "#manfaat", label: "Manfaat" },
    { href: "#testimoni", label: "Testimoni" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/90 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <a href="#top" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-orange-400 grid place-items-center text-white shadow-lg shadow-fuchsia-500/30">
            <Icon.Sparkle className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-extrabold text-slate-900 tracking-tight">Digital Creative</div>
            <div className="text-[10px] font-semibold text-fuchsia-600 uppercase tracking-widest">Extraclass</div>
          </div>
        </a>
        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-fuchsia-600 transition"
            >
              {l.label}
            </a>
          ))}
          <a
            href={WA_LINK}
            target="_blank"
            rel="noreferrer"
            className="ml-2 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-emerald-500/30 hover:scale-105 transition"
          >
            <Icon.Whatsapp className="w-4 h-4" /> Daftar
          </a>
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden w-10 h-10 grid place-items-center text-slate-800"
          aria-label="menu"
        >
          {open ? <Icon.Close className="w-6 h-6" /> : <Icon.Menu className="w-6 h-6" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 py-3 space-y-1 shadow-lg">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block px-3 py-2 text-sm font-medium text-slate-700 rounded-lg hover:bg-slate-50"
            >
              {l.label}
            </a>
          ))}
          <a
            href={WA_LINK}
            target="_blank"
            rel="noreferrer"
            className="block text-center rounded-lg bg-gradient-to-r from-emerald-500 to-green-600 px-4 py-2.5 text-sm font-semibold text-white"
          >
            Hubungi via WhatsApp
          </a>
        </div>
      )}
    </nav>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section id="top" className="relative pt-28 pb-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-violet-50 via-fuchsia-50 to-orange-50" />
      <div className="absolute top-20 -left-20 w-96 h-96 bg-fuchsia-300/30 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-orange-300/30 rounded-full blur-3xl -z-10" />
      <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-violet-300/30 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur border border-fuchsia-200 px-4 py-1.5 text-xs font-semibold text-fuchsia-700 mb-5 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-fuchsia-500 animate-pulse" />
            Program Ekstrakurikuler Digital untuk Siswa SD
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.05] tracking-tight">
            Mempersiapkan Generasi{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-violet-600 via-fuchsia-500 to-orange-500 bg-clip-text text-transparent">
                Kreatif
              </span>
            </span>
            , Komunikatif, Bijak Digital &{" "}
            <span className="bg-gradient-to-r from-orange-500 via-rose-500 to-fuchsia-600 bg-clip-text text-transparent">
              Berjiwa Entrepreneur
            </span>
          </h1>
          <p className="mt-6 text-lg text-slate-600 max-w-2xl leading-relaxed">
            Program <strong className="text-slate-900">Digital Creative Extraclass</strong> membekali siswa kelas 4, 5, & 6 dengan kemampuan komunikasi, desain digital, dan kewirausahaan melalui pendekatan <em>Learning by Doing</em> — menghasilkan karya nyata di setiap pertemuan.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={WA_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-6 py-3.5 font-semibold text-white shadow-xl shadow-emerald-500/30 hover:scale-[1.03] transition"
            >
              <Icon.Whatsapp className="w-5 h-5" />
              Daftar Sekarang
            </a>
            <a
              href="#paket"
              className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-6 py-3.5 font-semibold text-slate-800 hover:border-fuchsia-400 hover:text-fuchsia-600 transition shadow-sm"
            >
              Lihat Paket Program
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 max-w-lg">
            {[
              { num: "12.000+", label: "Siswa Peserta" },
              { num: "100+", label: "Sekolah Mitra" },
              { num: "3 Tema", label: "Unggulan" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">{s.num}</div>
                <div className="text-xs sm:text-sm text-slate-500 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero visual */}
        <div className="lg:col-span-5 relative">
          <div className="relative mx-auto max-w-md">
            <div className="absolute -inset-4 bg-gradient-to-r from-fuchsia-400 via-violet-500 to-orange-400 rounded-3xl blur-2xl opacity-40" />
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src={heroImg}
                alt="Siswa SD Indonesia sedang presentasi program Digital Creative Extraclass"
                className="w-full h-auto object-cover aspect-[4/5]"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur rounded-2xl p-4 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {["🧕", "🧒", "👧", "👦"].map((e, i) => (
                      <div key={i} className="w-8 h-8 rounded-full bg-white border-2 border-white grid place-items-center text-lg shadow">
                        {e}
                      </div>
                    ))}
                  </div>
                  <div className="text-xs text-slate-600 flex-1">
                    <div className="font-bold text-slate-900">Kelas 4, 5, & 6 SD</div>
                    Maks. 50 siswa per batch
                  </div>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-green-600 grid place-items-center text-white shadow-md">
                    <Icon.Check className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
            {/* Floating badges */}
            <div className="absolute -top-3 -left-3 bg-white rounded-2xl px-3 py-2 shadow-lg border border-slate-100 flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-fuchsia-500 to-violet-600 grid place-items-center text-white">
                <Icon.Mic className="w-4 h-4" />
              </div>
              <div className="text-xs">
                <div className="font-bold text-slate-900">Public Speaking</div>
                <div className="text-slate-500">Percaya diri</div>
              </div>
            </div>
            <div className="absolute -bottom-3 -right-3 bg-white rounded-2xl px-3 py-2 shadow-lg border border-slate-100 flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-400 to-rose-500 grid place-items-center text-white">
                <Icon.Palette className="w-4 h-4" />
              </div>
              <div className="text-xs">
                <div className="font-bold text-slate-900">Desain Digital</div>
                <div className="text-slate-500">Kreatif & nyata</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Section wrapper helpers ---------- */
function SectionLabel({ children, color = "fuchsia" }: { children: React.ReactNode; color?: string }) {
  const map: Record<string, string> = {
    fuchsia: "bg-fuchsia-100 text-fuchsia-700",
    violet: "bg-violet-100 text-violet-700",
    orange: "bg-orange-100 text-orange-700",
    emerald: "bg-emerald-100 text-emerald-700",
    rose: "bg-rose-100 text-rose-700",
    sky: "bg-sky-100 text-sky-700",
  };
  return (
    <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${map[color] || map.fuchsia}`}>
      <Icon.Sparkle className="w-3.5 h-3.5" /> {children}
    </div>
  );
}

/* ---------- Pendahuluan ---------- */
function Pendahuluan() {
  return (
    <section id="tentang" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <SectionLabel>Pendahuluan</SectionLabel>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
            Keterampilan Kreatif & <span className="text-fuchsia-600">Growth Mindset</span> adalah Aset Masa Depan
          </h2>
          <p className="mt-5 text-slate-600 leading-relaxed">
            Di era transformasi digital, pola pikir bertumbuh (<em>growth mindset</em>) dan kemampuan berkarya digital adalah aset paling berharga bagi siswa.
          </p>
          <p className="mt-3 text-slate-600 leading-relaxed">
            Program <strong>Digital Creative Extraclass</strong> dirancang untuk membekali siswa dengan kemampuan komunikasi, desain, dan kewirausahaan melalui pendekatan praktik langsung <em>Learning by Doing</em>.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4">
            {[
              { icon: Icon.Shield, t: "Bijak Digital", d: "Gawai sebagai sarana berkarya" },
              { icon: Icon.Target, t: "Berbasis Proyek", d: "Output karya setiap sesi" },
              { icon: Icon.Users, t: "Kurikulum Berjenjang", d: "Sesuai usia SD" },
              { icon: Icon.Trophy, t: "12.000+ Alumni", d: "Teruji di berbagai kota" },
            ].map((f, i) => (
              <div key={i} className="flex items-start gap-3 p-4 rounded-2xl bg-gradient-to-br from-slate-50 to-white border border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 grid place-items-center text-white shrink-0">
                  <f.icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm">{f.t}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{f.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-fuchsia-500/30">
            <img
              src={practiceImg}
              alt="Siswa SD Indonesia praktek digital creative bersama"
              className="w-full h-full object-cover aspect-[4/5]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur px-3 py-1.5 text-xs font-bold text-fuchsia-700 uppercase tracking-wider shadow">
                <Icon.Sparkle className="w-3.5 h-3.5" /> Visi Program
              </div>
              <div className="inline-flex items-center gap-1 rounded-full bg-emerald-500 px-3 py-1.5 text-xs font-bold text-white shadow">
                ⭐ 4.9/5
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
              <h3 className="text-xl sm:text-2xl font-extrabold leading-snug">
                Siswa bukan hanya menjadi pengguna teknologi, tapi <span className="text-amber-300">pencipta masa depan</span>.
              </h3>
              <p className="mt-3 text-white/85 text-sm leading-relaxed">
                Setiap siswa memegang gawai mereka sendiri dan mengubahnya menjadi alat belajar, berekspresi, dan berkarya.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Tujuan ---------- */
function Tujuan() {
  const items = [
    {
      icon: Icon.Phone,
      title: "Pemanfaatan Teknologi Bijak",
      desc: "Mengajarkan siswa memanfaatkan gawai sebagai sarana belajar dan berkarya yang efektif, bukan sekadar hiburan.",
      color: "from-sky-500 to-indigo-600",
    },
    {
      icon: Icon.Sparkle,
      title: "Growth Mindset",
      desc: "Membentuk pola pikir bertumbuh yang berfokus pada proses, solusi, dan kegigihan dalam belajar hal baru.",
      color: "from-fuchsia-500 to-violet-600",
    },
    {
      icon: Icon.Trophy,
      title: "Output Nyata Setiap Sesi",
      desc: "Memastikan setiap peserta menghasilkan karya digital konkret di setiap pertemuan — bukan sekadar teori.",
      color: "from-orange-400 to-rose-500",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <SectionLabel>Tujuan Program</SectionLabel>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900">
            Tiga Pilar Utama <span className="text-fuchsia-600">Digital Creative</span>
          </h2>
          <p className="mt-4 text-slate-600">
            Setiap pilar dirancang agar siswa pulang dengan kemampuan baru yang bisa langsung diterapkan.
          </p>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <div key={i} className="group relative bg-white rounded-3xl p-7 shadow-sm border border-slate-100 hover:shadow-2xl hover:-translate-y-1 transition-all">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${it.color} grid place-items-center text-white shadow-lg mb-5`}>
                <it.icon className="w-7 h-7" />
              </div>
              <div className="text-xs font-bold text-slate-400 mb-1">0{i + 1}</div>
              <h3 className="text-xl font-extrabold text-slate-900">{it.title}</h3>
              <p className="mt-3 text-slate-600 text-sm leading-relaxed">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Tema Utama ---------- */
function Tema() {
  const themes = [
    {
      emoji: "🎤",
      title: "Communication & Public Speaking Content",
      tag: "Tema 1",
      color: "from-violet-500 to-fuchsia-600",
      desc: "Membangun kepercayaan diri, komunikasi, dan teknik bercerita di depan publik maupun di depan kamera gawai.",
      points: ["Storytelling", "Vocal training", "On-camera confidence", "Short video content"],
    },
    {
      emoji: "🎨",
      title: "Digital Design Creative",
      tag: "Tema 2",
      color: "from-orange-400 to-rose-500",
      desc: "Menguasai dasar estetika visual dan produksi konten kreatif yang berdampak nyata.",
      points: ["Logo & poster", "Twibbon design", "Photo editing", "Visual branding"],
    },
    {
      emoji: "🚀",
      title: "Presentation & Entrepreneur with Growth Mindset",
      tag: "Tema 3",
      color: "from-emerald-400 to-teal-500",
      desc: "Integrasi kemampuan presentasi dan pengenalan dunia usaha dengan mentalitas tangguh untuk masa depan.",
      points: ["Pitching ide", "Web landing page", "Mini project bisnis", "Growth mindset"],
    },
  ];

  return (
    <section id="tema" className="py-20 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-fuchsia-200/20 rounded-full blur-3xl -z-10" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <SectionLabel color="violet">Tema Utama</SectionLabel>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900">
            Digital Creative Talent
          </h2>
          <p className="mt-4 text-slate-600">
            Tiga tema besar yang akan dipelajari siswa secara bertahap selama program berlangsung.
          </p>
        </div>
        <div className="mt-14 space-y-6">
          {themes.map((t, i) => (
            <div
              key={i}
              className="relative bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all overflow-hidden"
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b ${t.color}`} />
              <div className="p-6 sm:p-8 grid md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-2 flex items-center gap-4">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${t.color} grid place-items-center text-4xl shadow-lg shrink-0`}>
                    {t.emoji}
                  </div>
                </div>
                <div className="md:col-span-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`text-xs font-bold uppercase tracking-widest bg-gradient-to-r ${t.color} bg-clip-text text-transparent`}>
                      {t.tag}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">{t.title}</h3>
                  <p className="mt-2 text-slate-600 text-sm leading-relaxed">{t.desc}</p>
                </div>
                <div className="md:col-span-4">
                  <div className="grid grid-cols-2 gap-2">
                    {t.points.map((p) => (
                      <div key={p} className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700">
                        <Icon.Check className="w-4 h-4 text-emerald-500 shrink-0" /> {p}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Paket ---------- */
function Paket() {
  const plans = [
    {
      name: "Paket Intensive",
      period: "1 Bulan",
      price: "350.000",
      priceSuffix: "/peserta",
      desc: "Program akselerasi untuk pengenalan dasar kreativitas digital.",
      features: [
        "4 Kali Pertemuan (1 Bulan)",
        "120 Menit per Pertemuan",
        "Maks. 50 Siswa (Kelas 4, 5, 6)",
        "Karya nyata setiap pertemuan",
        "Sertifikat Program",
      ],
      color: "from-sky-500 to-indigo-600",
      badge: "",
      popular: false,
    },
    {
      name: "Paket Full Journey",
      period: "3 Bulan",
      price: "250.000",
      priceSuffix: "/peserta /bulan",
      desc: "Program mendalam untuk penguasaan keahlian yang komprehensif.",
      features: [
        "12 Kali Pertemuan (3 Bulan)",
        "90 Menit per Pertemuan",
        "1x dalam seminggu",
        "Maks. 50 Siswa (Kelas 4, 5, 6)",
        "Karya nyata setiap sesi",
        "Sertifikat per Tema",
      ],
      color: "from-fuchsia-500 via-violet-600 to-indigo-600",
      badge: "Paling Populer",
      popular: true,
    },
    {
      name: "Paket Super Excellent",
      period: "1 Hari",
      price: "75.000",
      priceSuffix: "/peserta",
      desc: "Program intensif 1 hari dengan output lengkap dan portofolio digital.",
      features: [
        "1 Kali Pertemuan (1 Hari)",
        "180 Menit Sesi Penuh",
        "Maks. 50 Siswa (Kelas 4, 5, 6)",
        "Output: Video, Twibbon & Web",
        "Landing page portofolio siswa",
      ],
      color: "from-orange-400 to-rose-500",
      badge: "Hemat",
      popular: false,
    },
  ];

  return (
    <section id="paket" className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <SectionLabel color="orange">Pilihan Paket</SectionLabel>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900">
            Pilih Paket Sesuai Kebutuhan Sekolah
          </h2>
          <p className="mt-4 text-slate-600">
            Tiga pilihan durasi program — dari pengenalan singkat hingga pendalaman menyeluruh.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((p, i) => (
            <div
              key={i}
              className={`relative rounded-3xl p-8 flex flex-col ${
                p.popular
                  ? "bg-gradient-to-br from-violet-600 via-fuchsia-600 to-orange-500 text-white shadow-2xl shadow-fuchsia-500/30 md:-translate-y-4 ring-4 ring-fuchsia-200"
                  : "bg-white text-slate-900 shadow-sm border border-slate-100 hover:shadow-xl transition"
              }`}
            >
              {p.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className={`text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full shadow-md ${
                    p.popular ? "bg-white text-fuchsia-600" : "bg-slate-900 text-white"
                  }`}>
                    ⭐ {p.badge}
                  </span>
                </div>
              )}
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${p.color} grid place-items-center text-white shadow-lg mb-5`}>
                {i === 0 ? <Icon.Target className="w-6 h-6" /> : i === 1 ? <Icon.Rocket className="w-6 h-6" /> : <Icon.Trophy className="w-6 h-6" />}
              </div>
              <div className={`text-xs font-bold uppercase tracking-widest ${p.popular ? "text-white/80" : "text-slate-400"}`}>
                {p.period}
              </div>
              <h3 className="mt-1 text-2xl font-extrabold">{p.name}</h3>
              <p className={`mt-2 text-sm ${p.popular ? "text-white/80" : "text-slate-500"}`}>{p.desc}</p>

              <div className="mt-6 flex items-baseline gap-1">
                <span className={`text-sm font-semibold ${p.popular ? "text-white/80" : "text-slate-500"}`}>Rp</span>
                <span className="text-4xl font-extrabold tracking-tight">{p.price}</span>
              </div>
              <div className={`text-xs ${p.popular ? "text-white/70" : "text-slate-500"}`}>{p.priceSuffix}</div>

              <ul className="mt-6 space-y-3 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <span className={`mt-0.5 w-5 h-5 rounded-full grid place-items-center shrink-0 ${
                      p.popular ? "bg-white/20" : "bg-emerald-100"
                    }`}>
                      <Icon.Check className={`w-3.5 h-3.5 ${p.popular ? "text-white" : "text-emerald-600"}`} />
                    </span>
                    <span className={p.popular ? "text-white/95" : "text-slate-700"}>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={WA_LINK}
                target="_blank"
                rel="noreferrer"
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-semibold text-sm transition ${
                  p.popular
                    ? "bg-white text-fuchsia-600 hover:scale-[1.03]"
                    : "bg-slate-900 text-white hover:bg-slate-800"
                }`}
              >
                <Icon.Whatsapp className="w-4 h-4" />
                Pilih Paket Ini
              </a>
            </div>
          ))}
        </div>

        <p className="text-center mt-8 text-xs text-slate-500">
          * Investasi belum termasuk biaya transportasi mentor ke lokasi sekolah.
        </p>
      </div>
    </section>
  );
}

/* ---------- Manfaat ---------- */
function Manfaat() {
  const siswa = [
    "Lebih percaya diri tampil & berbicara di depan umum",
    "Kreatif dan bijak dalam penggunaan sarana digital",
    "Memiliki portofolio karya digital sendiri",
    "Terlatih berpikir kreatif dan memiliki growth mindset",
    "Memahami dasar entrepreneur untuk masa depan",
  ];
  const sekolah = [
    "Program unggulan tambahan bagi sekolah",
    "Meningkatkan citra sekolah yang modern dan update zaman",
    "Mendukung ekstrakurikuler yang berdampak bagi siswa",
    "Output nyata untuk branding & media promosi sekolah",
    "Nilai tambah bagi orang tua dalam memilih sekolah",
  ];

  return (
    <section id="manfaat" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <SectionLabel color="emerald">Manfaat Program</SectionLabel>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900">
            Dampak Nyata Bagi Siswa & Sekolah
          </h2>
          <p className="mt-4 text-slate-600">
            Lihat bagaimana siswa kami tumbuh percaya diri saat mempraktikkan keterampilan digital mereka.
          </p>
        </div>

        <div className="mt-12 relative rounded-3xl overflow-hidden shadow-2xl">
          <img
            src={presentationImg}
            alt="Siswi SD Indonesia berhijab sedang presentasi dengan percaya diri"
            className="w-full h-64 sm:h-80 md:h-96 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/70 via-slate-900/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 md:max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-3 py-1.5 text-xs font-bold text-white uppercase tracking-widest shadow mb-3">
              <Icon.Trophy className="w-3.5 h-3.5" /> Hasil Nyata
            </div>
            <h3 className="text-white text-2xl sm:text-3xl font-extrabold leading-tight">
              Dari pemalu menjadi <span className="text-amber-300">percaya diri</span> di depan kelas
            </h3>
            <p className="mt-2 text-white/85 text-sm leading-relaxed hidden sm:block">
              Program kami membangun karakter siswa secara bertahap — dari berani bersuara hingga memimpin presentasi dengan lantang.
            </p>
          </div>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="relative rounded-3xl bg-gradient-to-br from-violet-50 via-fuchsia-50 to-white border border-violet-100 p-8 overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-fuchsia-200/40 rounded-full blur-2xl" />
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 grid place-items-center text-white shadow-lg">
                <Icon.Users className="w-7 h-7" />
              </div>
              <h3 className="mt-5 text-2xl font-extrabold text-slate-900">Bagi Siswa</h3>
              <p className="mt-1 text-sm text-slate-500">Transformasi kemampuan & karakter siswa</p>
              <ul className="mt-6 space-y-3">
                {siswa.map((s) => (
                  <li key={s} className="flex items-start gap-3">
                    <span className="mt-0.5 w-6 h-6 rounded-full bg-fuchsia-100 text-fuchsia-600 grid place-items-center shrink-0">
                      <Icon.Check className="w-4 h-4" />
                    </span>
                    <span className="text-slate-700 text-sm leading-relaxed">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative rounded-3xl bg-gradient-to-br from-orange-50 via-amber-50 to-white border border-orange-100 p-8 overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-200/40 rounded-full blur-2xl" />
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-400 to-rose-500 grid place-items-center text-white shadow-lg">
                <Icon.School className="w-7 h-7" />
              </div>
              <h3 className="mt-5 text-2xl font-extrabold text-slate-900">Bagi Sekolah</h3>
              <p className="mt-1 text-sm text-slate-500">Nilai tambah & branding institusi</p>
              <ul className="mt-6 space-y-3">
                {sekolah.map((s) => (
                  <li key={s} className="flex items-start gap-3">
                    <span className="mt-0.5 w-6 h-6 rounded-full bg-orange-100 text-orange-600 grid place-items-center shrink-0">
                      <Icon.Check className="w-4 h-4" />
                    </span>
                    <span className="text-slate-700 text-sm leading-relaxed">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Keunggulan ---------- */
function Keunggulan() {
  const items = [
    {
      icon: Icon.Phone,
      title: "Peralatan Mandiri",
      desc: "Siswa belajar menggunakan handphone/gadget milik sendiri sehingga dapat mempraktikkan materi di mana saja.",
    },
    {
      icon: Icon.Target,
      title: "Berbasis Proyek",
      desc: "Fokus pada hasil karya nyata: Logo, Video, Presentasi, hingga Website Portofolio siswa.",
    },
    {
      icon: Icon.Sparkle,
      title: "Kurikulum Berjenjang",
      desc: "Materi disesuaikan dengan tingkat pemahaman anak usia SD untuk hasil yang optimal.",
    },
    {
      icon: Icon.Trophy,
      title: "Dipercaya Belasan Ribu Siswa",
      desc: "Telah diikuti 12.000+ siswa dan terselenggara di berbagai kota di Indonesia.",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-violet-900 to-fuchsia-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.15) 0%, transparent 40%), radial-gradient(circle at 80% 80%, rgba(251,146,60,0.25) 0%, transparent 40%)"
      }} />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur px-3 py-1 text-xs font-bold text-fuchsia-200 uppercase tracking-wider">
            <Icon.Sparkle className="w-3.5 h-3.5" /> Keunggulan
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold">
            Mengapa Memilih <span className="bg-gradient-to-r from-fuchsia-300 to-orange-300 bg-clip-text text-transparent">Program Kami?</span>
          </h2>
          <p className="mt-4 text-white/70">
            Pendekatan praktis, output nyata, dan pengalaman yang telah teruji di ribuan sekolah.
          </p>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((it, i) => (
            <div key={i} className="rounded-2xl bg-white/5 backdrop-blur border border-white/10 p-6 hover:bg-white/10 transition">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-fuchsia-400 to-orange-400 grid place-items-center text-white shadow-lg mb-4">
                <it.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-extrabold">{it.title}</h3>
              <p className="mt-2 text-sm text-white/70 leading-relaxed">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Testimoni ---------- */
function Testimoni() {
  const items = [
    {
      name: "Aisyah Putri",
      role: "Siswi Kelas 5",
      avatar: "👧",
      color: "from-fuchsia-400 to-pink-500",
      quote: "Aku jadi berani bicara di depan kelas! Dulu malu kalau disuruh presentasi, sekarang malah suka karena sudah belajar cara bikin video keren pakai HP sendiri.",
    },
    {
      name: "Rafa Athaya",
      role: "Siswa Kelas 6",
      avatar: "🧒",
      color: "from-sky-400 to-indigo-500",
      quote: "Keren banget! Aku bisa bikin logo dan twibbon sendiri. Teman-teman sampai minta diajarin. Aku juga bikin landing page buat jualan kue mamaku.",
    },
    {
      name: "Ibu Siti Nurhaliza",
      role: "Kepala Sekolah",
      avatar: "👩‍🏫",
      color: "from-emerald-400 to-teal-500",
      quote: "Program ini menjadi nilai tambah luar biasa bagi sekolah kami. Orang tua siswa sangat antusias karena melihat anaknya pulang membawa karya digital yang membanggakan.",
    },
    {
      name: "Bapak Hendra",
      role: "Orang Tua Siswa",
      avatar: "👨",
      color: "from-orange-400 to-rose-500",
      quote: "Sejak ikut kelas ini, anak saya lebih bijak menggunakan HP. Tidak cuma main game, tapi sekarang produktif bikin konten dan desain. Terima kasih!",
    },
    {
      name: "Kayla Azzahra",
      role: "Siswi Kelas 4",
      avatar: "👩‍🎓",
      color: "from-violet-400 to-fuchsia-500",
      quote: "Kakak mentornya sabar banget ngajarinnya. Aku belajar bikin poster acara sekolah, lalu dipajang di mading. Rasanya bangga banget lihat karyaku dipajang!",
    },
    {
      name: "Arka Pradipta",
      role: "Siswa Kelas 5",
      avatar: "👦",
      color: "from-amber-400 to-orange-500",
      quote: "Aku jadi tahu cara bikin video yang bagus, mulai dari cerita sampai editing. Mimpi aku sekarang pengen jadi konten kreator yang bermanfaat.",
    },
  ];

  return (
    <section id="testimoni" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <SectionLabel color="rose">Testimoni</SectionLabel>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900">
            Dipercaya Lebih dari <span className="text-fuchsia-600">12.000 Siswa</span>
          </h2>
          <p className="mt-4 text-slate-600">
            Program ini telah memberikan dampak nyata bagi siswa SD dan sekolah di berbagai kota di Indonesia.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 hover:shadow-xl transition flex flex-col"
            >
              <div className="flex gap-0.5 text-amber-400 mb-4">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Icon.Star key={k} className="w-4 h-4" />
                ))}
              </div>
              <p className="text-slate-700 text-sm leading-relaxed italic flex-1">"{t.quote}"</p>
              <div className="mt-5 pt-5 border-t border-slate-100 flex items-center gap-3">
                <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.color} grid place-items-center text-xl shadow-md`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm">{t.name}</div>
                  <div className="text-xs text-slate-500">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Penutup CTA ---------- */
function Penutup() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[32px] bg-gradient-to-br from-violet-600 via-fuchsia-600 to-orange-500 p-10 sm:p-16 text-white overflow-hidden shadow-2xl shadow-fuchsia-500/40">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-10 w-72 h-72 bg-orange-300/20 rounded-full blur-3xl" />
          <div className="relative text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur px-4 py-1.5 text-xs font-bold uppercase tracking-widest mb-5">
              🚀 Mari Bergabung
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold leading-tight">
              Jadikan Siswa Anda <br className="hidden sm:block" />
              Pencipta Masa Depan yang <span className="text-amber-200">Kompetitif</span>
            </h2>
            <p className="mt-5 max-w-2xl mx-auto text-white/85 leading-relaxed">
              Program ini adalah langkah nyata dalam mendukung literasi digital dan kemandirian siswa sejak dini.
              Bersama <strong className="text-white">Digital Creative Extraclass</strong>, siswa tidak hanya menjadi pengguna teknologi — tapi menjadi penciptanya.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white text-fuchsia-600 px-7 py-4 font-bold shadow-xl hover:scale-[1.03] transition"
              >
                <Icon.Whatsapp className="w-5 h-5" />
                Hubungi Kami via WhatsApp
              </a>
              <a
                href={`tel:+${WA_NUMBER}`}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/30 backdrop-blur px-7 py-4 font-semibold text-white hover:bg-white/20 transition"
              >
                📞 081-235-927-16
              </a>
            </div>
            <p className="mt-6 text-xs text-white/70">
              Hormat kami, Tim Digital Creative Extraclass
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8 items-start">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-orange-400 grid place-items-center text-white">
              <Icon.Sparkle className="w-5 h-5" />
            </div>
            <div>
              <div className="text-white font-extrabold">Digital Creative</div>
              <div className="text-[10px] font-semibold text-fuchsia-400 uppercase tracking-widest">Extraclass</div>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            Mempersiapkan generasi kreatif, komunikatif, bijak digital, dan berjiwa entrepreneur sejak usia SD.
          </p>
        </div>
        <div>
          <div className="text-white font-bold mb-3 text-sm">Program</div>
          <ul className="space-y-2 text-sm">
            <li><a href="#tema" className="hover:text-white">Tema Program</a></li>
            <li><a href="#paket" className="hover:text-white">Pilihan Paket</a></li>
            <li><a href="#manfaat" className="hover:text-white">Manfaat</a></li>
            <li><a href="#testimoni" className="hover:text-white">Testimoni</a></li>
          </ul>
        </div>
        <div>
          <div className="text-white font-bold mb-3 text-sm">Kontak</div>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 px-4 py-2 text-sm font-semibold hover:bg-emerald-500/20 transition"
          >
            <Icon.Whatsapp className="w-4 h-4" /> 081-235-927-16
          </a>
          <p className="mt-3 text-xs">Tersedia untuk diskusi program & penjadwalan di sekolah Anda.</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-slate-800 text-xs text-slate-500 flex flex-col sm:flex-row justify-between gap-2">
        <div>© {new Date().getFullYear()} Digital Creative Extraclass. All rights reserved.</div>
        <div>Dibuat untuk generasi kreatif Indonesia 🇮🇩</div>
      </div>
    </footer>
  );
}

/* ---------- Floating WhatsApp ---------- */
function FloatingWA() {
  return (
    <a
      href={WA_LINK}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 grid place-items-center text-white shadow-2xl shadow-emerald-500/50 hover:scale-110 transition"
      aria-label="WhatsApp"
    >
      <Icon.Whatsapp className="w-7 h-7" />
      <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-30" />
    </a>
  );
}

/* ---------- App ---------- */
export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased scroll-smooth">
      <Nav />
      <main>
        <Hero />
        <Pendahuluan />
        <Tujuan />
        <Tema />
        <Paket />
        <Manfaat />
        <Keunggulan />
        <Testimoni />
        <Penutup />
      </main>
      <Footer />
      <FloatingWA />
    </div>
  );
}

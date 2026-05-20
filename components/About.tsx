"use client";

import { useScrollReveal, useCounter } from "@/hooks/useAnimations";

function RevealDiv({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function IpkRing() {
  const { value, ref } = useCounter(3.5, 2);
  return (
    <div ref={ref} className="ipk-ring flex-shrink-0" style={{ width: 72, height: 72 }}>
      <div className="ipk-inner">
        <span className="font-syne font-black text-lg text-emerald-400">{value.toFixed(2)}</span>
        <span className="text-[8px] font-mono text-slate-500">/4.00</span>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative z-10 py-24 px-6 lg:px-10">
      <div className="max-w-6xl mx-auto">

        <RevealDiv>
          <p className="label-line text-blue-400 text-xs font-mono tracking-widest uppercase mb-4">
            Background
          </p>
        </RevealDiv>

        <RevealDiv delay={80}>
          <h2 className="font-syne font-black text-4xl md:text-5xl tracking-tight mb-12 leading-tight">
            Tentang{" "}
            <em className="font-serif italic font-normal text-gradient">Saya</em>
          </h2>
        </RevealDiv>

        <div className="grid lg:grid-cols-5 gap-12 items-start">

          {/* Bio */}
          <RevealDiv className="lg:col-span-3" delay={120}>
            <p className="text-slate-400 text-sm leading-8 font-mono mb-5">
              Saya{" "}
              <span className="text-blue-400 font-semibold">Farid Yanuar Hidayat</span> —
              mahasiswa D3 Teknik Informatika di{" "}
              <span className="text-blue-400">PENS</span> dengan IPK 3.50/4.00.
              Fokus saya adalah membangun aplikasi mobile yang tidak hanya bekerja
              dengan baik, tetapi juga terasa menyenangkan untuk digunakan.
            </p>
            <p className="text-slate-400 text-sm leading-8 font-mono mb-5">
              Saat ini terlibat aktif di{" "}
              <span className="text-emerald-400">PDBL PENS</span> sebagai Software
              Engineer — mengimplementasikan fitur perangkat lunak menggunakan metodologi{" "}
              <span className="text-emerald-400">Agile/Scrum</span>.
            </p>
            <p className="text-slate-400 text-sm leading-8 font-mono">
              Ketertarikan saya kini merambah ke integrasi{" "}
              <span className="text-pink-400">Kecerdasan Buatan (AI/ML)</span> ke
              dalam aplikasi mobile — dibuktikan lewat Nutrify yang menggabungkan
              Flutter dengan rekomendasi berbasis Machine Learning.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="mailto:faridyanuar45@gmail.com"
                className="inline-flex items-center gap-2 px-4 py-2 border border-white/10
                           rounded text-slate-400 hover:border-blue-400/30 hover:text-blue-400
                           transition-all text-xs font-mono"
              >
                ✉ faridyanuar45@gmail.com
              </a>
              <a
                href="tel:+6285576962002"
                className="inline-flex items-center gap-2 px-4 py-2 border border-white/10
                           rounded text-slate-400 hover:border-blue-400/30 hover:text-blue-400
                           transition-all text-xs font-mono"
              >
                📞 +62 855 7696 202
              </a>
            </div>
          </RevealDiv>

          {/* Cards */}
          <div className="lg:col-span-2 flex flex-col gap-4">

            <RevealDiv delay={160}>
              <div className="p-5 rounded-xl border border-white/[0.07] bg-white/[0.02] flex items-center gap-5">
                <IpkRing />
                <div>
                  <div className="font-syne font-bold text-sm text-slate-200 mb-1">
                    D3 Teknik Informatika
                  </div>
                  <div className="text-xs font-mono text-slate-500">
                    Politeknik Elektronika Negeri Surabaya
                  </div>
                  <div className="text-xs font-mono text-blue-400 mt-1">2024 – Sekarang</div>
                </div>
              </div>
            </RevealDiv>

            <RevealDiv delay={200}>
              <div className="p-5 rounded-xl border border-white/[0.07] bg-white/[0.02]">
                <div className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-3">
                  Fokus Akademik
                </div>
                <div className="flex flex-wrap gap-2">
                  {["Pemrograman Mobile", "Web Dev", "OOP", "Struktur Data", "DBMS"].map((f) => (
                    <span
                      key={f}
                      className={`text-xs font-mono px-2.5 py-1 rounded border
                        ${f === "Pemrograman Mobile"
                          ? "border-blue-400/20 text-blue-400"
                          : f === "DBMS"
                          ? "border-emerald-400/20 text-emerald-400"
                          : "border-white/10 text-slate-400"}`}
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </RevealDiv>

            <RevealDiv delay={240}>
              <div className="p-5 rounded-xl border border-emerald-400/15 bg-emerald-400/[0.02] relative overflow-hidden">
                <div className="edu-dot" />
                <div className="pl-3">
                  <div className="text-xs font-mono text-emerald-400 mb-1.5 uppercase tracking-widest">
                    Feb 2026 – Sekarang
                  </div>
                  <div className="font-syne font-bold text-sm text-slate-200 mb-1">
                    Software Engineering
                  </div>
                  <div className="text-xs font-mono text-slate-500">
                    PDBL PENS · Agile/Scrum · Internal Software Dev
                  </div>
                </div>
              </div>
            </RevealDiv>

          </div>
        </div>
      </div>
    </section>
  );
}

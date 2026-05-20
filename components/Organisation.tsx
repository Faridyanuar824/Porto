"use client";

import { useScrollReveal } from "@/hooks/useAnimations";

const ORGS = [
  {
    year: "2025",
    title: "Panitia LKMM Pra-TD",
    detail: "PENS · Kepemimpinan & Manajemen Mahasiswa",
    color: "border-blue-400/20",
    yearColor: "text-blue-400",
    accent: "linear-gradient(90deg,#60a5fa,transparent)",
    active: false,
  },
  {
    year: "2026",
    title: "Panitia LKMM TD",
    detail: "PENS · Leadership Training Tingkat Dasar",
    color: "border-emerald-400/20",
    yearColor: "text-emerald-400",
    accent: "linear-gradient(90deg,#34d399,transparent)",
    active: false,
  },
  {
    year: "Feb 2026 – Sekarang",
    title: "Software Engineer",
    detail: "PDBL PENS · Agile/Scrum · Internal Dev",
    color: "border-emerald-400/15",
    yearColor: "text-emerald-400",
    accent: "linear-gradient(90deg,#34d399,transparent)",
    active: true,
  },
];

function OrgCard({ org }: { org: (typeof ORGS)[0] }) {
  const ref = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`reveal group relative rounded-xl border ${org.color} bg-white/[0.02]
                  p-5 hover:-translate-y-1 transition-all duration-300`}
    >
      <div className="card-accent-line" style={{ background: org.accent }} />
      <div className={`text-xs font-mono uppercase tracking-widest mb-2 flex items-center gap-1.5 ${org.yearColor}`}>
        {org.active && (
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping-slow" />
        )}
        {org.year}
      </div>
      <div className="font-syne font-bold text-sm text-slate-200 mb-1">{org.title}</div>
      <div className="text-xs font-mono text-slate-500">{org.detail}</div>
    </div>
  );
}

export default function Organisation() {
  const labelRef = useScrollReveal();
  const titleRef = useScrollReveal();

  return (
    <section id="org" className="relative z-10 py-24 px-6 lg:px-10 border-t border-white/[0.05]">
      <div className="max-w-6xl mx-auto">

        <div ref={labelRef} className="reveal">
          <p className="label-line text-blue-400 text-xs font-mono tracking-widest uppercase mb-4">
            Organisasi & Kepemimpinan
          </p>
        </div>
        <div ref={titleRef} className="reveal">
          <h2 className="font-syne font-black text-4xl md:text-5xl tracking-tight mb-12 leading-tight">
            Di Luar <em className="font-serif italic font-normal text-gradient">Kode</em>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ORGS.map((org) => (
            <OrgCard key={org.title} org={org} />
          ))}
        </div>

      </div>
    </section>
  );
}

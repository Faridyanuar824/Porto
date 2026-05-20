"use client";

import { useScrollReveal } from "@/hooks/useAnimations";

const CONTACTS = [
  {
    href: "https://github.com/Faridyanuar824",
    icon: "⬡",
    iconBg: "bg-blue-400/10",
    label: "GitHub",
    value: "github.com/Faridyanuar824",
    valueColor: "text-blue-400",
    external: true,
  },
  {
    href: "mailto:faridyanuar45@gmail.com",
    icon: "✉",
    iconBg: "bg-emerald-400/10",
    label: "Email",
    value: "faridyanuar45@gmail.com",
    valueColor: "text-emerald-400",
    external: false,
  },
  {
    href: "tel:+6285576962002",
    icon: "📞",
    iconBg: "bg-pink-400/10",
    label: "WhatsApp / Phone",
    value: "+62 855 7696 202",
    valueColor: "text-pink-400",
    external: false,
  },
];

function ContactItem({ c, i }: { c: (typeof CONTACTS)[0]; i: number }) {
  const ref = useScrollReveal();
  return (
    <div ref={ref} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
      <a
        href={c.href}
        target={c.external ? "_blank" : undefined}
        rel={c.external ? "noopener noreferrer" : undefined}
        className="contact-card flex items-center gap-4 p-4 rounded-xl
                   border border-white/[0.07] bg-white/[0.02] text-slate-300 no-underline block"
      >
        <div className={`w-10 h-10 rounded-lg ${c.iconBg} flex items-center justify-center text-lg flex-shrink-0`}>
          {c.icon}
        </div>
        <div>
          <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
            {c.label}
          </div>
          <div className={`text-xs font-mono ${c.valueColor}`}>{c.value}</div>
        </div>
      </a>
    </div>
  );
}

export default function Contact() {
  const labelRef = useScrollReveal();
  const titleRef = useScrollReveal();
  const subRef   = useScrollReveal();
  const cardRef  = useScrollReveal();
  const locationRef = useScrollReveal();

  return (
    <section
      id="contact"
      className="relative z-10 py-24 px-6 lg:px-10 border-t border-white/[0.05]"
    >
      <div className="max-w-6xl mx-auto">

        <div ref={labelRef} className="reveal">
          <p className="label-line text-blue-400 text-xs font-mono tracking-widest uppercase mb-4">
            Get In Touch
          </p>
        </div>
        <div ref={titleRef} className="reveal">
          <h2 className="font-syne font-black text-4xl md:text-5xl tracking-tight mb-4 leading-tight">
            Mari <em className="font-serif italic font-normal text-gradient">Terhubung</em>
          </h2>
        </div>
        <div ref={subRef} className="reveal">
          <p className="text-slate-500 text-sm font-mono mb-12 max-w-md">
            Terbuka untuk posisi Flutter / Mobile Developer Intern. Yuk ngobrol!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">

          {/* Contact links */}
          <div className="flex flex-col gap-3">
            {CONTACTS.map((c, i) => (
              <ContactItem key={c.href} c={c} i={i} />
            ))}

            {/* Location */}
            <div ref={locationRef} className="reveal" style={{ transitionDelay: "240ms" }}>
              <div className="flex items-center gap-4 p-4 rounded-xl border border-white/[0.07] bg-white/[0.02]">
                <div className="w-10 h-10 rounded-lg bg-blue-400/10 flex items-center justify-center text-lg flex-shrink-0">
                  📍
                </div>
                <div>
                  <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Lokasi</div>
                  <div className="text-xs font-mono text-slate-400">Surabaya, Jawa Timur · WIB (UTC+7)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Availability card */}
          <div ref={cardRef} className="reveal rounded-2xl border border-blue-400/15 bg-blue-400/[0.02] p-7">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping-slow flex-shrink-0" />
              <span className="font-syne font-bold text-sm text-slate-200">Tersedia untuk Internship</span>
            </div>
            <p className="text-slate-400 text-sm font-mono leading-7 mb-7">
              Saya sedang aktif mencari posisi{" "}
              <span className="text-blue-400">Flutter / Mobile Developer Intern</span>.
              Siap berkontribusi dari UI slicing, integrasi API, hingga AI integration —
              dengan metodologi <span className="text-emerald-400">Agile</span> yang sudah saya terapkan.
            </p>
            <a
              href="mailto:faridyanuar45@gmail.com"
              className="btn-glow flex items-center justify-center gap-2 w-full px-6 py-3.5
                         bg-blue-400 text-bg font-syne font-black text-sm rounded-sm
                         hover:-translate-y-0.5 transition-all"
            >
              📩 Kirim Pesan Sekarang
            </a>
            <div className="mt-6 pt-6 border-t border-white/[0.06]">
              <div className="grid grid-cols-3 gap-3 text-center">
                {[
                  { val: "3.50",  sub: "IPK",    color: "text-blue-400"    },
                  { val: "Agile", sub: "Method",  color: "text-emerald-400" },
                  { val: "Fasih", sub: "English", color: "text-pink-400"    },
                ].map(({ val, sub, color }) => (
                  <div key={sub}>
                    <div className={`font-syne font-black text-lg ${color}`}>{val}</div>
                    <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">{sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

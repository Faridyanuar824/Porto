"use client";

import { useTyped } from "@/hooks/useAnimations";
import PhoneMockup from "./PhoneMockup";

const PHRASES = [
  "Flutter Developer",
  "Mobile Enthusiast",
  "UI/UX Slicer",
  "AI Integrator",
];

export default function Hero() {
  const typed = useTyped(PHRASES);

  return (
    <section className="relative min-h-screen flex items-center pt-16 px-6 lg:px-10 overflow-hidden z-10">

      {/* Orbs */}
      <div className="orb w-96 h-96 bg-blue-500/10 -top-20 right-20" />
      <div className="orb w-72 h-72 bottom-20 -left-10" style={{ background: "rgba(52,211,153,0.08)" }} />
      <div className="orb w-56 h-56 top-40 left-1/3" style={{ background: "rgba(244,114,182,0.06)" }} />

      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center py-20">

        {/* ── Left: Text ── */}
        <div>
          {/* Badge */}
          <div className="hero-d1 inline-flex items-center gap-2 px-3 py-1.5
                          border border-blue-400/25 rounded-full mb-7">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping-slow" />
            <span className="text-emerald-400 text-xs font-mono tracking-wider">
              Open for Internship · Surabaya
            </span>
          </div>

          {/* Name */}
          <h1
            className="hero-d2 font-syne font-black leading-[1.02] tracking-tight mb-3"
            style={{ fontSize: "clamp(40px, 5.5vw, 72px)" }}
          >
            Farid Yanuar<br />
            <span className="font-serif italic font-normal text-gradient">Hidayat</span>
          </h1>

          {/* Typed */}
          <p className="hero-d3 font-syne text-sm tracking-[0.2em] uppercase text-slate-500 mb-6">
            <span className="text-blue-400">{typed}</span>
            <span className="animate-blink text-blue-400">|</span>
          </p>

          {/* Bio */}
          <p className="hero-d4 text-slate-400 text-sm leading-relaxed max-w-md mb-8 font-mono">
            Mahasiswa{" "}
            <span className="text-blue-400">D3 Teknik Informatika PENS</span> — IPK 3.50/4.00.
            Spesialisasi Flutter/Dart, AI Integration, dan lingkungan Agile.
            Dari Figma ke production-ready app, saya handle dari nol.
          </p>

          {/* CTA */}
          <div className="hero-d5 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="btn-glow inline-flex items-center gap-2 px-6 py-3 bg-blue-400 text-bg
                         font-syne font-bold text-sm rounded-sm transition-all hover:-translate-y-0.5"
            >
              ⚡ Lihat Projects
            </a>
            <a
              href="https://github.com/Faridyanuar824"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/10 text-slate-300
                         font-syne font-semibold text-sm rounded-sm hover:border-white/25
                         hover:bg-white/[0.03] transition-all hover:-translate-y-0.5"
            >
              ⬡ GitHub
            </a>
          </div>
        </div>

        {/* ── Right: Phone Mockup ── */}
        <div className="hidden lg:flex relative justify-center">
          {/* Rotating ring */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="ring-rotate animate-spin-slow" style={{ width: 340, height: 340 }} />
          </div>

          {/* Float tags */}
          {[
            { label: "🗺️ GIS Mapping",   color: "text-blue-400",    border: "border-blue-400/20",    delay: "0s"   },
            { label: "🤖 AI Integration", color: "text-emerald-400", border: "border-emerald-400/20", delay: "0.5s" },
            { label: "🎨 UI Slicing",     color: "text-pink-400",    border: "border-pink-400/20",    delay: "1s"   },
          ].map(({ label, color, border, delay }, i) => (
            <span
              key={label}
              className={`animate-float-tag absolute z-20 bg-s2 border ${border} ${color}
                          font-syne font-semibold text-xs px-3 py-2 rounded-lg
                          whitespace-nowrap shadow-xl`}
              style={{
                animationDelay: delay,
                ...(i === 0 && { top: 24, right: 16 }),
                ...(i === 1 && { bottom: 64, left: 0 }),
                ...(i === 2 && { top: 176, right: 8 }),
              }}
            >
              {label}
            </span>
          ))}

          <PhoneMockup />
        </div>
      </div>
    </section>
  );
}

"use client";

import { useScrollReveal, useProgressReveal } from "@/hooks/useAnimations";

/* ── Types ── */
interface SkillCard {
  icon: string;
  name: string;
  accentColor: string;
  tags: { label: string; highlight?: boolean }[];
}

const SKILLS: SkillCard[] = [
  {
    icon: "📱", name: "Core Mobile",
    accentColor: "linear-gradient(90deg,#60a5fa,transparent)",
    tags: [
      { label: "Dart",          highlight: true },
      { label: "Flutter",       highlight: true },
      { label: "Android" },
      { label: "iOS" },
      { label: "Cross-Platform" },
    ],
  },
  {
    icon: "🎨", name: "UI/UX & Slicing",
    accentColor: "linear-gradient(90deg,#f472b6,transparent)",
    tags: [
      { label: "Figma to Code", highlight: true },
      { label: "Custom Painters" },
      { label: "Responsive Design" },
      { label: "Animations" },
      { label: "Tailwind CSS" },
      { label: "Bootstrap" },
    ],
  },
  {
    icon: "🤖", name: "AI & Machine Learning",
    accentColor: "linear-gradient(90deg,#34d399,transparent)",
    tags: [
      { label: "TensorFlow", highlight: true },
      { label: "Keras",      highlight: true },
      { label: "ML Integration" },
      { label: "Nutrify AI" },
    ],
  },
  {
    icon: "🌐", name: "Web & Backend",
    accentColor: "linear-gradient(90deg,#60a5fa,transparent)",
    tags: [
      { label: "HTML" },
      { label: "CSS" },
      { label: "JavaScript" },
      { label: "Laravel" },
      { label: "Java" },
      { label: "C" },
    ],
  },
  {
    icon: "🔌", name: "IoT & Embedded",
    accentColor: "linear-gradient(90deg,#f472b6,transparent)",
    tags: [
      { label: "Thingsboard", highlight: true },
      { label: "ESP32",       highlight: true },
      { label: "Sensor Integration" },
      { label: "Precision Farming" },
    ],
  },
  {
    icon: "🛠️", name: "Tools & Workflow",
    accentColor: "linear-gradient(90deg,#34d399,transparent)",
    tags: [
      { label: "Git / GitHub", highlight: true },
      { label: "Android Studio" },
      { label: "VS Code" },
      { label: "Agile/Scrum", highlight: true },
      { label: "Penulisan Teknis" },
    ],
  },
];

const LANG_SKILLS = [
  { label: "Bahasa Inggris",         level: "Fasih",   color: "bg-blue-400",   pct: 85 },
  { label: "Berbicara di Depan Umum", level: "Aktif",   color: "bg-emerald-400", pct: 80 },
  { label: "Penulisan Teknis",        level: "Terlatih", color: "bg-pink-400",    pct: 75 },
];

function SkillCardComp({ card }: { card: SkillCard }) {
  const ref = useScrollReveal();
  return (
    <div
      ref={ref}
      className="reveal group relative rounded-xl border border-white/[0.07] bg-white/[0.02]
                 p-5 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
    >
      <div className="card-accent-line" style={{ background: card.accentColor }} />
      <div className="w-9 h-9 rounded-lg bg-blue-400/10 flex items-center justify-center text-xl mb-4">
        {card.icon}
      </div>
      <div className="font-syne font-bold text-sm text-slate-200 mb-3">{card.name}</div>
      <div className="flex flex-wrap gap-1.5">
        {card.tags.map(({ label, highlight }) => (
          <span
            key={label}
            className={`skill-pill text-xs px-2.5 py-1 rounded-full border
              ${highlight
                ? "border-blue-400/25 text-blue-400 bg-blue-400/10"
                : "border-white/10 text-slate-400 bg-white/[0.03]"}`}
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProgressBar({ label, level, color, pct }: (typeof LANG_SKILLS)[0]) {
  const { ref, active } = useProgressReveal();
  return (
    <div>
      <div className="flex justify-between mb-1.5">
        <span className="text-xs font-mono text-slate-400">{label}</span>
        <span className={`text-xs font-mono ${color.replace("bg-", "text-")}`}>{level}</span>
      </div>
      <div className="h-1 rounded-full bg-white/[0.05] overflow-hidden">
        <div
          className={`h-full rounded-full ${color} transition-all duration-1000`}
          style={{ width: active ? `${pct}%` : "0%" }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const labelRef = useScrollReveal();
  const titleRef = useScrollReveal();
  const subRef   = useScrollReveal();
  const langRef  = useScrollReveal();

  return (
    <section
      id="skills"
      className="relative z-10 py-24 px-6 lg:px-10 border-t border-white/[0.05]"
    >
      <div className="max-w-6xl mx-auto">

        <div ref={labelRef} className="reveal">
          <p className="label-line text-blue-400 text-xs font-mono tracking-widest uppercase mb-4">
            Technical Toolkit
          </p>
        </div>
        <div ref={titleRef} className="reveal">
          <h2 className="font-syne font-black text-4xl md:text-5xl tracking-tight mb-4 leading-tight">
            Keahlian <em className="font-serif italic font-normal text-gradient">Teknis</em>
          </h2>
        </div>
        <div ref={subRef} className="reveal">
          <p className="text-slate-500 text-sm font-mono mb-12 max-w-md">
            Stack yang dipilih dengan cermat untuk membangun aplikasi mobile modern yang skalabel.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {SKILLS.map((card) => (
            <SkillCardComp key={card.name} card={card} />
          ))}
        </div>

        {/* Language / soft skills */}
        <div ref={langRef} className="reveal p-5 rounded-xl border border-white/[0.07] bg-white/[0.02]">
          <div className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-4">
            Bahasa & Soft Skills
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {LANG_SKILLS.map((s) => (
              <ProgressBar key={s.label} {...s} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

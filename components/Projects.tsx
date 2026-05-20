"use client";

import { useScrollReveal } from "@/hooks/useAnimations";

interface Project {
  num: string;
  badge: string;
  badgeColor: string;
  accentColor: string;
  numberColor: string;
  name: string;
  tagline: string;
  desc: string;
  features: string[];
  stack: string[];
  stackHighlight: string[];
  period: string;
  github: string;
  demo?: string;
}

const PROJECTS: Project[] = [
  {
    num: "01",
    badge: "🤖 AI · Flutter · Health",
    badgeColor: "bg-blue-400/10 border-blue-400/20 text-blue-400",
    accentColor: "linear-gradient(90deg,#60a5fa,transparent)",
    numberColor: "text-blue-400/[0.07] group-hover:text-blue-400/[0.12]",
    name: "Nutrify",
    tagline: "Pelacak Nutrisi Berbasis AI — Full-Stack Mobile App",
    desc: "Aplikasi mobile full-stack menggunakan Flutter untuk pemantauan nutrisi secara real-time dengan rekomendasi pola makan berbasis Machine Learning. Menggabungkan kekuatan TensorFlow/Keras dengan UI yang intuitif dan responsif.",
    features: [
      "Real-time nutrisi monitoring dengan ML-based dietary recommendations",
      "Dashboard kalori interaktif dengan visualisasi konsumsi harian & mingguan",
      "Full-stack architecture: Flutter frontend + AI/ML backend integration",
    ],
    stack: ["Flutter", "Dart", "TensorFlow", "Keras", "REST API", "Figma"],
    stackHighlight: ["Flutter", "Dart"],
    period: "Feb 2026 – Sekarang",
    github: "https://github.com/Faridyanuar824",
    demo: "#",
  },
  {
    num: "02",
    badge: "🔌 IoT · ESP32 · Thingsboard",
    badgeColor: "bg-pink-400/10 border-pink-400/20 text-pink-400",
    accentColor: "linear-gradient(90deg,#f472b6,transparent)",
    numberColor: "text-pink-400/[0.07] group-hover:text-pink-400/[0.12]",
    name: "Ta — Smart Fertilization",
    tagline: "Sistem Otomasi Pemupukan Presisi Berbasis IoT",
    desc: "Sistem pemupukan presisi berbasis IoT menggunakan framework Thingsboard dan ESP32 yang mampu mendeteksi kelembapan tanah melalui sensor secara real-time dan merancang automated decision-making untuk dosis pupuk yang optimal.",
    features: [
      "Real-time soil moisture monitoring via sensor network (ESP32)",
      "Automated precision fertilization — right dose, right time",
      "Dashboard Thingsboard untuk monitoring & kontrol jarak jauh",
    ],
    stack: ["Thingsboard", "ESP32", "IoT Sensors", "Embedded C", "MQTT"],
    stackHighlight: ["Thingsboard", "ESP32"],
    period: "Feb 2026 – Sekarang",
    github: "https://github.com/Faridyanuar824",
  },
];

function ProjectCard({ project }: { project: Project }) {
  const ref = useScrollReveal();
  return (
    <div
      ref={ref}
      className="reveal group relative rounded-2xl border border-white/[0.07] bg-white/[0.02]
                 p-7 hover:-translate-y-1 transition-all duration-400 overflow-hidden"
    >
      <div className="card-accent-line" style={{ background: project.accentColor }} />
      <span
        className={`absolute top-4 right-6 font-serif italic text-6xl font-normal
                   select-none transition-colors ${project.numberColor}`}
      >
        {project.num}
      </span>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border
                        text-[10px] font-syne font-bold tracking-widest uppercase mb-4
                        ${project.badgeColor}`}
          >
            {project.badge}
          </div>
          <h3 className="font-syne font-black text-2xl tracking-tight mb-2">{project.name}</h3>
          <p className="text-slate-500 text-xs font-mono italic mb-4">{project.tagline}</p>
          <p className="text-slate-400 text-sm font-mono leading-7 mb-5">{project.desc}</p>
          <div className="flex flex-col gap-2 mb-5">
            {project.features.map((f) => (
              <div key={f} className="flex items-start gap-2 text-sm font-mono text-slate-400">
                <span className="text-blue-400 flex-shrink-0 mt-0.5">→</span>
                {f}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 lg:justify-between">
          <div>
            <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-2">
              Tech Stack
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className={`text-[10px] font-mono px-2 py-0.5 rounded border
                    ${project.stackHighlight.includes(s)
                      ? "border-blue-400/20 text-blue-400"
                      : "border-white/10 text-slate-500"}`}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="text-[10px] font-mono text-emerald-400 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping-slow" />
            {project.period}
          </div>

          <div className="flex gap-2">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center text-xs font-syne font-bold px-3 py-2
                         border border-white/10 text-slate-400 rounded
                         hover:border-white/25 hover:text-slate-200 transition-all"
            >
              ⬡ GitHub
            </a>
            {project.demo && (
              <a
                href={project.demo}
                className="flex-1 text-center text-xs font-syne font-bold px-3 py-2
                           bg-blue-400/10 border border-blue-400/20 text-blue-400 rounded
                           hover:bg-blue-400 hover:text-bg transition-all"
              >
                ▶ Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const labelRef = useScrollReveal();
  const titleRef = useScrollReveal();
  const subRef   = useScrollReveal();

  return (
    <section
      id="projects"
      className="relative z-10 py-24 px-6 lg:px-10 border-t border-white/[0.05]"
    >
      <div className="max-w-6xl mx-auto">

        <div ref={labelRef} className="reveal">
          <p className="label-line text-blue-400 text-xs font-mono tracking-widest uppercase mb-4">
            Featured Work
          </p>
        </div>
        <div ref={titleRef} className="reveal">
          <h2 className="font-syne font-black text-4xl md:text-5xl tracking-tight mb-4 leading-tight">
            Technical <em className="font-serif italic font-normal text-gradient">Projects</em>
          </h2>
        </div>
        <div ref={subRef} className="reveal">
          <p className="text-slate-500 text-sm font-mono mb-12 max-w-md">
            Proyek nyata dengan tantangan nyata — dari AI nutrition tracker sampai IoT precision farming.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.num} project={p} />
          ))}
        </div>

      </div>
    </section>
  );
}

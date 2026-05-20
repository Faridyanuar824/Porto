const stats = [
  { value: "3.50", label: "IPK / 4.00",      color: "text-blue-400"    },
  { value: "3+",   label: "Tech Projects",    color: "text-emerald-400" },
  { value: "2+",   label: "Tahun Flutter",    color: "text-pink-400"    },
  { value: "Agile",label: "Methodology",      color: "text-blue-400"    },
];

export default function Stats() {
  return (
    <div className="relative z-10 border-y border-white/[0.05] bg-white/[0.01]">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map(({ value, label, color }) => (
          <div key={label} className="text-center">
            <div className={`font-syne font-black text-3xl tracking-tight ${color}`}>
              {value}
            </div>
            <div className="text-xs font-mono text-slate-500 uppercase tracking-widest mt-1">
              {label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

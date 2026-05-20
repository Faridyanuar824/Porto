export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.05] px-6 lg:px-10 py-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs font-mono text-slate-600">
          &copy; {new Date().getFullYear()}{" "}
          <span className="text-blue-400 font-syne font-bold">Farid Yanuar Hidayat</span>
          {" "}· D3 Teknik Informatika PENS
        </p>
        <p className="text-xs font-mono text-slate-600">
          Built with Next.js · Tailwind CSS · Flutter passion 💙
        </p>
      </div>
    </footer>
  );
}

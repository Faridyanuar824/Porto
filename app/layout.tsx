import type { Metadata } from "next";
import { Syne, DM_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-syne",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-mono",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic", "normal"],
  variable: "--font-instrument-serif",
});

export const metadata: Metadata = {
  title: "Farid Yanuar Hidayat — Flutter Developer",
  description:
    "Portfolio Farid Yanuar Hidayat — Flutter & Mobile Developer, D3 Teknik Informatika PENS. IPK 3.50, AI Integration, Agile/Scrum.",
  keywords: ["Flutter", "Mobile Developer", "PENS", "Dart", "AI", "Internship"],
  authors: [{ name: "Farid Yanuar Hidayat" }],
  openGraph: {
    title: "Farid Yanuar Hidayat — Flutter Developer",
    description: "Portfolio Flutter Developer Intern · PENS · Surabaya",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`scroll-smooth ${syne.variable} ${dmMono.variable} ${instrumentSerif.variable}`}>
      <body className="relative min-h-screen bg-bg text-slate-200 font-mono">
        {children}
      </body>
    </html>
  );
}

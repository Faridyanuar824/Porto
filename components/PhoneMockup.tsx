"use client";

import { useEffect } from "react";

export default function PhoneMockup() {
  /* Animated map pins */
  useEffect(() => {
    const container = document.getElementById("map-pins");
    if (!container) return;

    const add = () => {
      const pin = document.createElement("div");
      const x = Math.random() * 80 + 10;
      const y = Math.random() * 70 + 10;
      pin.style.cssText = `
        position:absolute;left:${x}%;top:${y}%;
        width:7px;height:7px;border-radius:50%;
        background:#60a5fa;
        box-shadow:0 0 0 0 rgba(96,165,250,0.6);
        animation:pingSlow 2s ease forwards;
      `;
      container.appendChild(pin);
      setTimeout(() => pin.remove(), 2100);
    };

    const interval = setInterval(add, 900);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="phone-frame animate-float w-[250px] relative z-10">
      {/* Nutrify warm cream screen */}
      <div
        className="rounded-[28px] overflow-hidden"
        style={{ background: "#F5EDE0", minHeight: 480, padding: 0 }}
      >
        <div style={{ background: "#F5EDE0", padding: "10px 16px 0" }}>

          {/* Notch */}
          <div
            className="mx-auto mb-3 rounded-b-2xl"
            style={{ width: 56, height: 16, background: "#e8ddd0" }}
          />

          {/* Header */}
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-1.5">
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center text-[10px]"
                style={{ background: "linear-gradient(135deg,#f97316,#ea580c)" }}
              >
                🍊
              </div>
              <span
                className="font-syne font-black"
                style={{ fontSize: 13, color: "#1a1a1a" }}
              >
                Nutrify
              </span>
            </div>
            <span style={{ fontSize: 14 }}>🔔</span>
          </div>

          <p
            className="font-mono mb-2.5"
            style={{ fontSize: 8, color: "#9a8878" }}
          >
            01 Februari 2026
          </p>

          {/* Hero kalori card */}
          <div
            className="rounded-xl relative overflow-hidden mb-2.5"
            style={{
              background: "linear-gradient(135deg,#e8c49a,#d4956a)",
              minHeight: 80,
              padding: "10px 12px",
            }}
          >
            <div className="absolute right-2 top-1/2 -translate-y-1/2 text-3xl opacity-80">
              🥗
            </div>
            <p
              className="font-mono mb-0.5"
              style={{ fontSize: 7.5, color: "rgba(255,255,255,0.85)" }}
            >
              Tracking Kalori Harian
            </p>
            <p
              className="font-syne font-black"
              style={{ fontSize: 18, color: "#fff", lineHeight: 1.1, marginBottom: 6 }}
            >
              1.500 KAL
            </p>
            <button
              className="rounded-full font-syne font-bold"
              style={{
                background: "#2d6a4f",
                color: "#fff",
                fontSize: 7.5,
                border: "none",
                padding: "3px 10px",
              }}
            >
              Rincian
            </button>
          </div>

          {/* Target harian */}
          <div
            className="rounded-xl flex items-center justify-between mb-2.5"
            style={{
              background: "#fff",
              padding: "8px 12px",
              boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
            }}
          >
            <div>
              <p className="font-mono" style={{ fontSize: 7, color: "#9a8878" }}>
                Target Kalori Harian
              </p>
              <p className="font-syne font-bold" style={{ fontSize: 8, color: "#3d2b1f" }}>
                Cutting (Defisit Kalori)
              </p>
            </div>
            <p className="font-syne font-black" style={{ fontSize: 11, color: "#1a1a1a" }}>
              2.000 KAL
            </p>
          </div>

          {/* 4 meal cards */}
          <div className="grid grid-cols-2 gap-1.5">
            {[
              { label: "Makan Pagi",  icon: "🌤️" },
              { label: "Makan Siang", icon: "⛅" },
              { label: "Makan Malam", icon: "🌙" },
              { label: "Cemilan",     icon: "🧋" },
            ].map(({ label, icon }) => (
              <div
                key={label}
                className="rounded-xl flex flex-col items-start"
                style={{
                  background: "#fff",
                  padding: "8px 10px",
                  boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
                }}
              >
                <div className="flex items-center gap-1 mb-1">
                  <span
                    className="font-syne font-black"
                    style={{ fontSize: 8, color: "#f97316" }}
                  >
                    +
                  </span>
                  <span
                    className="font-syne font-bold"
                    style={{ fontSize: 7.5, color: "#3d2b1f" }}
                  >
                    {label}
                  </span>
                </div>
                <span style={{ fontSize: 18, marginBottom: 2 }}>{icon}</span>
                <span className="font-mono" style={{ fontSize: 7, color: "#9a8878" }}>
                  0 Kal
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}

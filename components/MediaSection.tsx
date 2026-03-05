"use client";

import { useEffect, useRef } from "react";

const ENVIRONMENT_STATS = [
  { value: "1,200m²", label: "De espacio" },
  { value: "200+", label: "Equipos" },
  { value: "15+", label: "Clases/semana" },
  { value: "6am–10pm", label: "Horario" },
];

export default function MediaSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el) => {
              el.classList.add("visible");
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="servicios"
      className="relative py-24 overflow-hidden bg-[#1A1A1A]"
      style={{ clipPath: "polygon(0 3%, 100% 0, 100% 97%, 0 100%)" }}
    >
      {/* Decorative glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#FF4500]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#F97316]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-14 reveal">
          <span className="inline-block text-[#FF4500] text-sm font-semibold tracking-widest uppercase mb-3">
            Nuestras Instalaciones
          </span>
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight"
            style={{ fontFamily: "var(--font-unbounded), system-ui" }}
          >
            UN ESPACIO PARA
            <br />
            <span className="text-[#FF4500]">SUPERARTE</span>
          </h2>
        </div>

        {/* Main gym showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-16">
          {/* CSS Gym Mockup */}
          <div className="reveal relative aspect-video lg:aspect-square rounded-2xl overflow-hidden border border-[#2A2A2A] bg-[#0D0D0D]">
            {/* Background gradient layers */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#1a0800] to-[#0D0D0D]" />
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "radial-gradient(ellipse at 30% 40%, #FF4500 0%, transparent 50%), radial-gradient(ellipse at 70% 70%, #F97316 0%, transparent 40%)",
              }}
            />

            {/* Simulated gym equipment silhouettes */}
            <div className="absolute inset-0 flex items-end justify-around p-8 pb-12">
              {/* Rack silhouette */}
              <div className="flex flex-col items-center gap-1 opacity-40">
                <div className="w-24 h-4 bg-[#888888] rounded" />
                <div className="w-2 h-20 bg-[#888888]" />
                <div className="w-2 h-20 bg-[#888888]" />
                <div className="flex gap-16">
                  <div className="w-2 h-6 bg-[#888888]" />
                  <div className="w-2 h-6 bg-[#888888]" />
                </div>
              </div>
              {/* Dumbbell rack */}
              <div className="flex flex-col items-center gap-2 opacity-50">
                <div className="flex gap-1">
                  {[20, 24, 28, 24, 20].map((h, i) => (
                    <div key={i} className="w-4 rounded bg-[#666666]" style={{ height: h }} />
                  ))}
                </div>
                <div className="w-32 h-3 bg-[#555555] rounded" />
              </div>
              {/* Bench */}
              <div className="flex flex-col items-center opacity-40">
                <div className="w-8 h-2 bg-[#888888] mb-1 rounded" />
                <div className="w-28 h-4 bg-[#777777] rounded" />
                <div className="flex gap-16 mt-1">
                  <div className="w-2 h-8 bg-[#666666]" />
                  <div className="w-2 h-8 bg-[#666666]" />
                </div>
              </div>
            </div>

            {/* Overlay text */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div
                  className="text-5xl font-black text-white/10"
                  style={{ fontFamily: "var(--font-unbounded), system-ui" }}
                >
                  SALA DE
                  <br />
                  PESAS
                </div>
              </div>
            </div>

            {/* Corner badge */}
            <div className="absolute top-4 left-4 bg-[#FF4500] text-white text-xs font-bold px-3 py-1 rounded-full">
              ABIERTO AHORA
            </div>
          </div>

          {/* Right: Service highlights */}
          <div className="reveal space-y-5">
            <h3
              className="text-3xl sm:text-4xl font-black text-white"
              style={{ fontFamily: "var(--font-unbounded), system-ui" }}
            >
              EQUIPAMIENTO
              <br />
              <span className="text-[#FF4500]">DE PRIMER NIVEL</span>
            </h3>
            <p className="text-[#888888] text-lg leading-relaxed">
              Contamos con las mejores marcas del mercado. Desde máquinas
              de musculación hasta zona de peso libre completa. Todo lo que
              necesitas para alcanzar tus metas está aquí.
            </p>

            <ul className="space-y-3">
              {[
                "Zona de peso libre con barras olímpicas",
                "Máquinas de última generación",
                "Sala de cardio con pantallas individuales",
                "Área de estiramiento y movilidad",
                "Vestuarios con duchas",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-[#F5F5F5]">
                  <span className="w-5 h-5 rounded-full bg-[#FF4500]/20 border border-[#FF4500]/50 flex items-center justify-center flex-shrink-0">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#FF4500" strokeWidth="3" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Stats row */}
        <div className="reveal grid grid-cols-2 sm:grid-cols-4 gap-4">
          {ENVIRONMENT_STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#0D0D0D] border border-[#2A2A2A] rounded-2xl p-6 text-center hover:-translate-y-1 transition-transform duration-200"
            >
              <div
                className="text-3xl font-black text-[#FF4500] mb-1"
                style={{ fontFamily: "var(--font-unbounded), system-ui" }}
              >
                {stat.value}
              </div>
              <div className="text-[#888888] text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

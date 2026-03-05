"use client";

import { useEffect, useRef } from "react";

const WA_LINK =
  "https://wa.me/1234567890?text=Hola%2C%20quiero%20m%C3%A1s%20info%20sobre%20el%20gimnasio";

const TITLE_WORDS = ["FORJA", "TU", "MEJOR", "VERSIÓN"];

const STATS = [
  { value: "500+", label: "Miembros activos" },
  { value: "★4.9", label: "Calificación" },
  { value: "5 Años", label: "De experiencia" },
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const words = containerRef.current?.querySelectorAll(".hero-word");
    words?.forEach((w, i) => {
      setTimeout(() => {
        (w as HTMLElement).style.opacity = "1";
        (w as HTMLElement).style.transform = "translateY(0)";
      }, i * 120);
    });
    const subtitle = containerRef.current?.querySelector(".hero-subtitle");
    const cta = containerRef.current?.querySelector(".hero-cta");
    const stats = containerRef.current?.querySelector(".hero-stats");
    setTimeout(() => {
      if (subtitle) {
        (subtitle as HTMLElement).style.opacity = "1";
        (subtitle as HTMLElement).style.transform = "translateY(0)";
      }
    }, 550);
    setTimeout(() => {
      if (cta) {
        (cta as HTMLElement).style.opacity = "1";
        (cta as HTMLElement).style.transform = "translateY(0)";
      }
    }, 700);
    setTimeout(() => {
      if (stats) {
        (stats as HTMLElement).style.opacity = "1";
        (stats as HTMLElement).style.transform = "translateY(0)";
      }
    }, 850);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
      aria-label="Sección principal"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#0D0D0D] via-[#0D0D0D] to-[#1a0800] z-0" />
      <div
        className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 70% 50%, #FF4500 0%, transparent 60%)",
        }}
      />
      <div
        className="absolute inset-0 z-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,69,0,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,69,0,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left: Text */}
          <div>
            <div
              className="inline-flex items-center gap-2 border border-[#FF4500]/40 text-[#FF4500] text-xs font-semibold px-3 py-1.5 rounded-full mb-6"
              style={{
                opacity: 0,
                transform: "translateY(16px)",
                animation: "fadeUp 0.5s ease 0ms forwards",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF4500] animate-pulse" />
              ESPACIO FITNESS
            </div>

            <h1 className="mb-6">
              {TITLE_WORDS.map((word, i) => (
                <span
                  key={word}
                  className="hero-word block text-[clamp(3rem,8vw,7rem)] leading-none tracking-tight"
                  style={{
                    fontFamily: "var(--font-unbounded), system-ui",
                    fontWeight: 900,
                    opacity: 0,
                    transform: "translateY(40px)",
                    transition: "opacity 0.6s ease, transform 0.6s ease",
                    color: i === 2 ? "#FF4500" : "#F5F5F5",
                  }}
                >
                  {word}
                </span>
              ))}
            </h1>

            <p
              className="hero-subtitle text-[#888888] text-lg sm:text-xl max-w-md leading-relaxed mb-8"
              style={{
                opacity: 0,
                transform: "translateY(20px)",
                transition: "opacity 0.6s ease, transform 0.6s ease",
              }}
            >
              Sala de pesas, clases grupales y entrenadores certificados. Tu
              transformación comienza aquí.
            </p>

            <div
              className="hero-cta flex flex-col sm:flex-row gap-4 mb-10"
              style={{
                opacity: 0,
                transform: "translateY(20px)",
                transition: "opacity 0.6s ease, transform 0.6s ease",
              }}
            >
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#FF4500] hover:bg-[#e03d00] text-white font-bold px-8 py-4 rounded-full text-base transition-all duration-200 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,69,0,0.6)]"
                aria-label="Comenzar en WhatsApp"
              >
                <WhatsAppIcon />
                COMENZAR AHORA
              </a>
              <a
                href="#beneficios"
                className="inline-flex items-center justify-center gap-2 border border-[#2A2A2A] hover:border-[#FF4500] text-[#F5F5F5] font-semibold px-8 py-4 rounded-full text-base transition-all duration-200 hover:text-[#FF4500]"
              >
                VER SERVICIOS
              </a>
            </div>

            <div
              className="hero-stats flex flex-wrap gap-6"
              style={{
                opacity: 0,
                transform: "translateY(20px)",
                transition: "opacity 0.6s ease, transform 0.6s ease",
              }}
            >
              {STATS.map((stat, i) => (
                <div key={i} className="flex items-center gap-3">
                  {i > 0 && <div className="w-px h-8 bg-[#2A2A2A]" />}
                  <div>
                    <div
                      className="text-2xl font-black text-white leading-none"
                      style={{ fontFamily: "var(--font-unbounded), system-ui" }}
                    >
                      {stat.value}
                    </div>
                    <div className="text-[#888888] text-xs mt-0.5">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual */}
          <div className="relative hidden lg:flex items-center justify-center">
            <GymVisual />
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0D0D0D] to-transparent z-10" />
    </section>
  );
}

function GymVisual() {
  return (
    <div className="relative w-full max-w-lg aspect-square">
      <div className="absolute inset-8 rounded-full bg-gradient-to-br from-[#FF4500]/30 to-[#F97316]/10 blur-2xl" />
      <div className="relative z-10 w-full h-full rounded-3xl border border-[#2A2A2A] bg-[#1A1A1A]/80 backdrop-blur-sm overflow-hidden flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 p-8">
          <div className="text-[#FF4500] opacity-80">
            <DumbbellIcon size={80} />
          </div>
          <div
            className="text-white text-center text-xl font-black tracking-tight"
            style={{ fontFamily: "var(--font-unbounded), system-ui" }}
          >
            SALOMON
            <br />
            <span className="text-[#FF4500]">GYM</span>
          </div>
          <div className="text-[#888888] text-xs text-center tracking-widest uppercase">
            Espacio Fitness
          </div>
        </div>
        <div className="absolute top-4 right-4 bg-[#0D0D0D]/90 border border-[#2A2A2A] rounded-xl p-3 text-center">
          <div
            className="text-[#FF4500] font-black text-lg"
            style={{ fontFamily: "var(--font-unbounded), system-ui" }}
          >
            500+
          </div>
          <div className="text-[#888888] text-[10px]">Miembros</div>
        </div>
        <div className="absolute bottom-4 left-4 bg-[#0D0D0D]/90 border border-[#2A2A2A] rounded-xl p-3 text-center">
          <div
            className="text-[#F97316] font-black text-lg"
            style={{ fontFamily: "var(--font-unbounded), system-ui" }}
          >
            4.9 ★
          </div>
          <div className="text-[#888888] text-[10px]">Calificación</div>
        </div>
      </div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#FF4500]" />
      <div className="absolute bottom-0 right-1/4 w-2 h-2 rounded-full bg-[#F97316]" />
    </div>
  );
}

function DumbbellIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6.5 6.5h11M6.5 17.5h11M3 9v6M7 7v10M17 7v10M21 9v6" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

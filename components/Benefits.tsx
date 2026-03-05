"use client";

import { useEffect, useRef } from "react";

const BENEFITS = [
  {
    id: "pesas",
    title: "Sala de Pesas",
    description:
      "Zona de peso libre completa con barras olímpicas, mancuernas hasta 50kg y máquinas de musculación de alta gama.",
    icon: DumbbellIcon,
    accent: "#FF4500",
    size: "large",
    tags: ["Peso libre", "Máquinas", "Cardio"],
  },
  {
    id: "clases",
    title: "Clases Grupales",
    description:
      "Más de 15 clases semanales: spinning, HIIT, yoga, zumba y más. Instructores certificados.",
    icon: GroupIcon,
    accent: "#F97316",
    size: "large",
    tags: ["Spinning", "HIIT", "Yoga", "Zumba"],
  },
  {
    id: "entrenadores",
    title: "Entrenadores Certificados",
    description:
      "Profesionales con titulación oficial que diseñan tu plan personalizado.",
    icon: CoachIcon,
    accent: "#FF4500",
    size: "small",
    tags: [],
  },
  {
    id: "horarios",
    title: "Horario Flexible",
    description: "Abierto de lunes a domingo, de 6:00 AM a 10:00 PM.",
    icon: ClockIcon,
    accent: "#F97316",
    size: "small",
    tags: [],
  },
];

export default function Benefits() {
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
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="beneficios"
      className="py-24 bg-[#0D0D0D]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 reveal">
          <div>
            <span className="inline-block text-[#FF4500] text-sm font-semibold tracking-widest uppercase mb-3">
              Por qué elegirnos
            </span>
            <h2
              className="text-4xl sm:text-5xl font-black text-white leading-tight"
              style={{ fontFamily: "var(--font-unbounded), system-ui" }}
            >
              TODO LO QUE
              <br />
              <span className="text-[#FF4500]">NECESITAS</span>
            </h2>
          </div>
          <p className="text-[#888888] text-lg max-w-xs sm:text-right leading-relaxed">
            Un espacio completo diseñado para tu transformación física.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Large card 1: Sala de Pesas */}
          <BentoCard benefit={BENEFITS[0]} className="lg:col-span-2 reveal" />

          {/* Small card 1 */}
          <BentoCard benefit={BENEFITS[2]} className="reveal" />

          {/* Small card 2 */}
          <BentoCard benefit={BENEFITS[3]} className="reveal" />

          {/* Large card 2: Clases Grupales */}
          <BentoCard benefit={BENEFITS[1]} className="lg:col-span-2 reveal" />
        </div>
      </div>
    </section>
  );
}

function BentoCard({
  benefit,
  className,
}: {
  benefit: (typeof BENEFITS)[0];
  className?: string;
}) {
  const Icon = benefit.icon;
  return (
    <div
      className={`group relative bg-[#1A1A1A] border border-[#2A2A2A] rounded-3xl p-7 overflow-hidden hover:-translate-y-1 hover:border-[#FF4500]/40 transition-all duration-300 ${className}`}
    >
      {/* Glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 30% 30%, ${benefit.accent}15 0%, transparent 60%)`,
        }}
      />

      <div className="relative z-10">
        {/* Icon */}
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
          style={{ backgroundColor: `${benefit.accent}20`, color: benefit.accent }}
        >
          <Icon size={24} />
        </div>

        {/* Title */}
        <h3
          className="text-xl font-black text-white mb-3"
          style={{ fontFamily: "var(--font-unbounded), system-ui" }}
        >
          {benefit.title}
        </h3>

        {/* Description */}
        <p className="text-[#888888] leading-relaxed mb-4">
          {benefit.description}
        </p>

        {/* Tags */}
        {benefit.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {benefit.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2.5 py-1 rounded-full border"
                style={{
                  borderColor: `${benefit.accent}40`,
                  color: benefit.accent,
                  backgroundColor: `${benefit.accent}10`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function DumbbellIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6.5 6.5h11M6.5 17.5h11M3 9v6M7 7v10M17 7v10M21 9v6" />
    </svg>
  );
}

function GroupIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function CoachIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 7h-9" />
      <path d="M14 17H5" />
      <circle cx="17" cy="17" r="3" />
      <circle cx="7" cy="7" r="3" />
    </svg>
  );
}

function ClockIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

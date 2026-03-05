"use client";

import { useEffect, useRef } from "react";

const TESTIMONIALS = [
  {
    name: "Carlos M.",
    role: "Miembro desde 2022",
    initials: "CM",
    color: "#FF4500",
    rating: 5,
    text: "Increíble ambiente y equipamiento de primera. Llevo 2 años entrenando aquí y los resultados hablan por sí solos. Los entrenadores son muy profesionales.",
  },
  {
    name: "Laura G.",
    role: "Miembro desde 2021",
    initials: "LG",
    color: "#F97316",
    rating: 5,
    text: "Las clases de spinning son brutales (en el buen sentido). El profe Juan es un crack. Además el horario amplio me permite entrenar antes del trabajo.",
  },
  {
    name: "Andrés P.",
    role: "Miembro desde 2023",
    initials: "AP",
    color: "#FF4500",
    rating: 5,
    text: "Vine buscando bajar de peso y encontré mucho más: una comunidad increíble, un lugar donde da gusto entrenar. Totalmente recomendado.",
  },
  {
    name: "Sofía R.",
    role: "Miembro desde 2022",
    initials: "SR",
    color: "#F97316",
    rating: 5,
    text: "Las clases de yoga y zumba son fantásticas. El ambiente es muy motivador y las instalaciones están siempre limpias y bien mantenidas.",
  },
];

export default function Testimonials() {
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
      id="testimonios"
      className="py-24 bg-[#1A1A1A] relative overflow-hidden"
    >
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-[#FF4500]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <span className="inline-block text-[#FF4500] text-sm font-semibold tracking-widest uppercase mb-3">
            Testimonios
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black text-white"
            style={{ fontFamily: "var(--font-unbounded), system-ui" }}
          >
            LO QUE DICEN
            <br />
            <span className="text-[#FF4500]">NUESTROS MIEMBROS</span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.name}
              className="reveal group bg-[#0D0D0D] border border-[#2A2A2A] rounded-3xl p-6 hover:border-[#FF4500]/30 hover:-translate-y-1 transition-all duration-300"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Quote mark */}
              <div
                className="text-5xl font-black leading-none mb-4"
                style={{ color: t.color, fontFamily: "Georgia, serif" }}
                aria-hidden="true"
              >
                &ldquo;
              </div>

              {/* Text */}
              <p className="text-[#888888] text-sm leading-relaxed mb-6">
                {t.text}
              </p>

              {/* Stars */}
              <div className="flex gap-0.5 mb-4" aria-label={`${t.rating} estrellas`}>
                {Array.from({ length: t.rating }).map((_, si) => (
                  <svg
                    key={si}
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="#F97316"
                    aria-hidden="true"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                  style={{ backgroundColor: t.color }}
                  aria-hidden="true"
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-white text-sm font-semibold">{t.name}</div>
                  <div className="text-[#888888] text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Overall rating banner */}
        <div className="reveal mt-10 bg-[#0D0D0D] border border-[#2A2A2A] rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className="text-5xl font-black text-white"
              style={{ fontFamily: "var(--font-unbounded), system-ui" }}
            >
              4.9
            </div>
            <div>
              <div className="flex gap-1 mb-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <svg key={s} width="18" height="18" viewBox="0 0 24 24" fill="#F97316" aria-hidden="true">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>
              <div className="text-[#888888] text-sm">Basado en +200 reseñas</div>
            </div>
          </div>
          <div className="text-[#888888] text-sm text-center sm:text-right">
            Calificación promedio de miembros activos
          </div>
        </div>
      </div>
    </section>
  );
}

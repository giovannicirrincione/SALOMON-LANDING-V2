"use client";

import { useEffect, useRef } from "react";

const WA_LINK =
  "https://wa.me/1234567890?text=Hola%2C%20quiero%20m%C3%A1s%20info%20sobre%20el%20gimnasio";

const CHECKLIST = [
  "Clase de prueba GRATIS",
  "Sin contrato de permanencia",
  "Entrenador asignado el primer mes",
  "Acceso a todas las clases grupales",
];

export default function FinalCTA() {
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
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-28 overflow-hidden"
      aria-labelledby="final-cta-heading"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a0800] via-[#0D0D0D] to-[#0D0D0D]" />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 50% 50%, #FF4500 0%, transparent 60%)",
        }}
      />
      {/* Diagonal clip */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,69,0,0.08) 0%, transparent 50%)",
        }}
      />

      {/* Large background text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="text-[20vw] font-black text-white/[0.03] whitespace-nowrap"
          style={{ fontFamily: "var(--font-unbounded), system-ui" }}
        >
          ÚNETE
        </span>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <div className="reveal inline-flex items-center gap-2 border border-[#FF4500]/40 text-[#FF4500] text-xs font-semibold px-3 py-1.5 rounded-full mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF4500] animate-pulse" />
          OFERTA DE BIENVENIDA
        </div>

        {/* Heading */}
        <h2
          id="final-cta-heading"
          className="reveal text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-none mb-6"
          style={{ fontFamily: "var(--font-unbounded), system-ui" }}
        >
          ÚNETE
          <br />
          <span className="text-[#FF4500]">HOY</span>
        </h2>

        <p className="reveal text-[#888888] text-xl max-w-2xl mx-auto leading-relaxed mb-10">
          Da el primer paso hacia tu mejor versión. Sin excusas, sin esperas.
          Tu transformación empieza con un mensaje.
        </p>

        {/* Checklist */}
        <div className="reveal flex flex-wrap justify-center gap-4 mb-12">
          {CHECKLIST.map((item) => (
            <div key={item} className="flex items-center gap-2 text-[#F5F5F5] text-sm">
              <span className="w-5 h-5 rounded-full bg-[#FF4500]/20 border border-[#FF4500]/60 flex items-center justify-center flex-shrink-0">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#FF4500" strokeWidth="3" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
              {item}
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="reveal">
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#FF4500] hover:bg-[#e03d00] text-white font-black text-lg sm:text-xl px-10 py-5 rounded-full transition-all duration-200 hover:scale-105 hover:shadow-[0_0_50px_rgba(255,69,0,0.7)]"
            aria-label="Empezar en el gimnasio via WhatsApp"
          >
            <WhatsAppIcon />
            EMPEZAR POR WHATSAPP
          </a>
          <p className="text-[#888888] text-sm mt-4">
            Respuesta en menos de 24 horas
          </p>
        </div>
      </div>
    </section>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

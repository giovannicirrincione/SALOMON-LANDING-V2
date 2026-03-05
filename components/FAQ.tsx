"use client";

import { useEffect, useRef } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    q: "¿Necesito experiencia previa para inscribirme?",
    a: "No, para nada. Atendemos a personas de todos los niveles, desde principiantes absolutos hasta atletas avanzados. Nuestros entrenadores te guiarán desde el primer día.",
  },
  {
    q: "¿Cuáles son los horarios del gimnasio?",
    a: "Estamos abiertos de lunes a viernes de 6:00 AM a 10:00 PM, sábados de 7:00 AM a 9:00 PM y domingos de 8:00 AM a 6:00 PM. Los días festivos consultá por WhatsApp.",
  },
  {
    q: "¿Las clases grupales tienen costo adicional?",
    a: "No. Las clases grupales están incluidas en tu membresía mensual sin costo adicional. Podés asistir a todas las clases que quieras.",
  },
  {
    q: "¿Ofrecen planes de entrenamiento personalizado?",
    a: "Sí. Contamos con entrenadores certificados que pueden diseñar un plan 100% personalizado según tus objetivos, horarios y condición física actual. Consultá disponibilidad y precios.",
  },
  {
    q: "¿Cuánto cuesta la membresía mensual?",
    a: "Tenemos diferentes planes adaptados a tus necesidades. Escribinos por WhatsApp para conocer los precios actuales y las promociones vigentes.",
  },
  {
    q: "¿Puedo hacer una clase de prueba antes de inscribirme?",
    a: "¡Por supuesto! Ofrecemos una clase de prueba gratuita para que conozcas las instalaciones y te sientas cómodo antes de tomar la decisión. Coordiná por WhatsApp.",
  },
];

export default function FAQ() {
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
    <section ref={sectionRef} id="faq" className="py-24 bg-[#0D0D0D]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <span className="inline-block text-[#FF4500] text-sm font-semibold tracking-widest uppercase mb-3">
            Preguntas Frecuentes
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black text-white"
            style={{ fontFamily: "var(--font-unbounded), system-ui" }}
          >
            TENEMOS
            <br />
            <span className="text-[#FF4500]">LAS RESPUESTAS</span>
          </h2>
        </div>

        {/* Accordion */}
        <div className="reveal">
          <Accordion type="single" collapsible className="space-y-3">
            {FAQS.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl px-6 data-[state=open]:border-[#FF4500]/40 transition-colors duration-200 overflow-hidden"
                style={{ borderBottom: "none" }}
              >
                <AccordionTrigger className="text-white text-left font-semibold py-5 hover:no-underline hover:text-[#FF4500] transition-colors duration-200 [&[data-state=open]]:text-[#FF4500]">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-[#888888] leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Still have questions */}
        <div className="reveal mt-10 text-center">
          <p className="text-[#888888] mb-4">
            ¿Todavía tenés dudas? Escribinos directamente.
          </p>
          <a
            href="https://wa.me/1234567890?text=Hola%2C%20tengo%20una%20pregunta%20sobre%20el%20gimnasio"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#FF4500]/50 text-[#FF4500] hover:bg-[#FF4500] hover:text-white font-semibold px-6 py-3 rounded-full transition-all duration-200"
          >
            <WhatsAppIcon />
            Preguntar por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

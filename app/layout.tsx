import type { Metadata } from "next";
import { Unbounded, DM_Sans } from "next/font/google";
import "./globals.css";

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-unbounded",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Salomon Gym | Espacio Fitness – Tu Gimnasio en Ciudad",
  description:
    "Salomon Gym Espacio Fitness: sala de pesas, clases grupales, entrenadores certificados. Empieza hoy tu transformación.",
  keywords: ["gimnasio", "salomon gym", "espacio fitness", "sala de pesas", "clases grupales", "entrenamiento"],
  openGraph: {
    title: "Salomon Gym | Espacio Fitness",
    description: "Forja tu mejor versión. Sala de pesas + clases grupales.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${unbounded.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}

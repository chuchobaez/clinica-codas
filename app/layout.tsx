import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Clínica Codas | Demo odontológica",
  description: "Demo de Clínica Codas, landing odontológica ficticia. Conocé al equipo y explorá el agendamiento.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="es-PY"><body>{children}</body></html>;
}

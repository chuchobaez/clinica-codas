"use client";

import { CalendarDays, ClipboardList, MapPin, Menu, MessageSquareText, Sparkles, UsersRound, X } from "lucide-react";
import { useRef, useState, type MouseEvent } from "react";

const links = [
  ["#especialidades", "Especialidades", Sparkles],
  ["#equipo", "Equipo", UsersRound],
  ["#visita", "Primera visita", ClipboardList],
  ["#resenas", "Reseñas", MessageSquareText],
  ["#contacto", "Contacto", MapPin],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);

  async function closeDrawer(destination?: string) {
    const panel = drawer.current;
    if (!panel?.open || panel.hasAttribute("data-closing")) return;

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && typeof panel.animate === "function") {
      const start = getComputedStyle(panel).transform;
      panel.setAttribute("data-closing", "");
      const animation = panel.animate(
        [{ transform: start }, { transform: "translateX(100%)" }],
        { duration: 300, easing: "cubic-bezier(.55, .08, .75, .45)", fill: "forwards" },
      );
      await animation.finished.catch(() => {});
      panel.close();
      animation.cancel();
      panel.removeAttribute("data-closing");
    } else {
      panel.close();
    }

    if (!destination) return;
    if (window.location.hash === destination) {
      document.getElementById(destination.slice(1))?.scrollIntoView();
    } else {
      window.location.hash = destination;
    }
  }

  function followDrawerLink(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const destination = event.currentTarget.hash;
    event.preventDefault();
    void closeDrawer(destination);
  }


  return (
    <>
      <header className="top glass">
        <a className="brand" href="#inicio" aria-label="Clínica Codas, inicio">
          <span className="mark" aria-hidden="true">✳</span>
          <span><small>CLÍNICA</small>codas<span className="dot">.</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Navegación principal">
          {links.map(([href, label, Icon]) => <a key={href} href={href}><Icon size={17} strokeWidth={1.65} aria-hidden="true" /> {label}</a>)}
        </nav>
        <div className="header-actions flex items-center gap-2">
          <a className="button navbook" href="#agenda" aria-label="Agendar consulta"><CalendarDays size={16} aria-hidden="true" /><span>Agendar<span className="navbook-extra"> consulta</span></span></a>
          <button className="menu secondary" type="button" aria-label="Abrir menú" aria-haspopup="dialog" aria-expanded={open} aria-controls="menu-lateral" onClick={() => {
            drawer.current?.showModal();
            setOpen(true);
          }}><Menu size={22} aria-hidden="true" /></button>
        </div>
      </header>
      <dialog ref={drawer} className="drawer glass" id="menu-lateral" aria-labelledby="menu-titulo" onClose={() => setOpen(false)} onCancel={event => {
        event.preventDefault();
        void closeDrawer();
      }} onClick={event => {
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.target === event.currentTarget && event.clientX < bounds.left) void closeDrawer();
      }}>
        <div className="flex items-start justify-between gap-4">
          <h2 id="menu-titulo">Clínica <em>Codas.</em></h2>
          <button type="button" className="menu secondary" aria-label="Cerrar menú" onClick={() => void closeDrawer()}><X size={22} aria-hidden="true" /></button>
        </div>
        <nav className="drawer-nav" aria-label="Menú lateral">
          {links.map(([href, label, Icon]) => <a key={href} href={href} onClick={followDrawerLink}><Icon size={17} strokeWidth={1.65} aria-hidden="true" /> {label}</a>)}
        </nav>
        <a className="button" href="#agenda" onClick={followDrawerLink}>Agendar consulta</a>
      </dialog>
    </>
  );
}

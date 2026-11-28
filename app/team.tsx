"use client";

import { CalendarDays, ChevronLeft, ChevronRight, Plus, Search, UserRound } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Portrait } from "./portrait";

import { roster } from "./demo-data";

type Professional = (typeof roster)[number];

function TeamCard({ member, onBook }: { member: Professional; onBook: (name: string) => void }) {
  const panel = useId();
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const open = (hovered || pinned || focused) && !dismissed;

  return (
    <article
      className="team-card glass"
      data-open={open}
      onPointerEnter={event => {
        if (event.pointerType !== "mouse") return;
        setHovered(true);
        setDismissed(false);
      }}
      onPointerLeave={() => setHovered(false)}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      onKeyDown={event => {
        if (event.key !== "Escape" || !open) return;
        const trigger = event.currentTarget.querySelector("button");
        trigger?.focus();
        setPinned(false);
        setDismissed(true);
      }}
    >
      <Portrait name={member.name} initials={member.initials} photo={member.photo} />
      <div className="team-card-info glass">
        <button className="team-toggle" type="button" aria-expanded={open} aria-controls={panel}
          onFocus={event => {
            if (event.currentTarget.matches(":focus-visible")) {
              setFocused(true);
              setDismissed(false);
            }
          }}
          onClick={() => {
            if (pinned || focused) {
              setPinned(false);
              setFocused(false);
              setDismissed(true);
            } else {
              setPinned(true);
              setDismissed(false);
            }
          }}>
          <span><UserRound size={15} aria-hidden="true" /> {member.name}</span>
          <Plus size={20} aria-hidden="true" />
        </button>
        <div className="team-details" id={panel} inert={!open}>
          <div>
            <p className="eyebrow">{member.specialty}</p>
            <div className="team-links">
              <a href="#agenda" onClick={() => onBook(member.name)}><CalendarDays size={15} aria-hidden="true" /> Consultar</a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function TeamGallery({ onBook }: { onBook: (name: string) => void }) {
  const [query, setQuery] = useState("");
  const [slide, setSlide] = useState(0);
  const gallery = useRef<HTMLDivElement>(null);
  const galleryId = useId();
  const touching = useRef(false);
  const resumeAt = useRef(0);
  const normalize = (text: string) => text.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
  const visible = roster.filter(member => normalize(`${member.name} ${member.specialty}`).includes(normalize(query.trim())));

  useEffect(() => {
    const viewport = gallery.current;
    if (!viewport || visible.length < 2) return;
    const mobile = window.matchMedia("(max-width: 740px) and (prefers-reduced-motion: no-preference)");
    const panel = viewport.closest(".scroll-panel");
    let inView = false;
    let frame = 0;
    let previousTime = 0;
    let distance = 0;

    function advance(time: number) {
      if (!viewport) return;
      const elapsed = previousTime ? Math.min(time - previousTime, 35) : 0;
      previousTime = time;
      const focused = document.activeElement;
      if (touching.current || time < resumeAt.current || panel?.hasAttribute("data-covered") ||
          (focused?.matches(":focus-visible") && viewport.contains(focused))) {
        distance = 0;
      } else {
        const end = viewport.scrollWidth - viewport.clientWidth;
        distance += elapsed * .045;
        const pixels = Math.floor(distance);
        if (end > 0 && pixels > 0) {
          distance -= pixels;
          const next = viewport.scrollLeft + pixels;
          viewport.scrollLeft = next >= end ? next % end : next;
        }
      }
      frame = requestAnimationFrame(advance);
    }

    function sync() {
      cancelAnimationFrame(frame);
      previousTime = 0;
      distance = 0;
      if (inView && mobile.matches && !document.hidden) frame = requestAnimationFrame(advance);
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(viewport);
    mobile.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      mobile.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [visible.length]);

  function releaseTouch() {
    touching.current = false;
    resumeAt.current = performance.now() + 950;
  }

  function moveSlide(index: number) {
    const viewport = gallery.current;
    resumeAt.current = performance.now() + 950;
    const card = viewport?.children.item(index);
    if (viewport && card instanceof HTMLElement) {
      viewport.scrollTo({
        left: card.offsetLeft,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
  }

  return (
    <>
      {roster.length > 8 && (
        <label className="team-search">
          <span><Search size={17} aria-hidden="true" /> Buscar por nombre o especialidad</span>
          <input type="search" value={query} onChange={event => {
            setQuery(event.target.value);
            setSlide(0);
            if (gallery.current) gallery.current.scrollLeft = 0;
          }} />
        </label>
      )}
      <div className="team-gallery" id={galleryId} ref={gallery} role="region" aria-label="Profesionales"
        onTouchStart={() => { touching.current = true; }}
        onTouchEnd={event => { if (event.touches.length === 0) releaseTouch(); }}
        onTouchCancel={releaseTouch}
        onScroll={event => {
          const viewport = event.currentTarget;
          const secondCard = viewport.children.item(1);
          if (secondCard instanceof HTMLElement && secondCard.offsetLeft > 0) {
            setSlide(Math.max(0, Math.round(viewport.scrollLeft / secondCard.offsetLeft)) % visible.length);
          }
        }}>
        {visible.map(member => <TeamCard key={member.name} member={member} onBook={onBook} />)}
        {visible.length > 1 && (
          <div className="team-loop-preview" aria-hidden="true" inert>
            <TeamCard member={visible[0]} onBook={onBook} />
          </div>
        )}
      </div>
      {visible.length > 1 && (
        <div className="team-carousel-controls">
          <button className="secondary" type="button" aria-label="Profesional anterior" aria-controls={galleryId} disabled={slide === 0} onClick={() => moveSlide(slide - 1)}><ChevronLeft size={20} aria-hidden="true" /></button>
          <span>{slide + 1} de {visible.length}</span>
          <button className="secondary" type="button" aria-label="Profesional siguiente" aria-controls={galleryId} disabled={slide >= visible.length - 1} onClick={() => moveSlide(slide + 1)}><ChevronRight size={20} aria-hidden="true" /></button>
        </div>
      )}
      {visible.length === 0 && <p role="status">No encontramos profesionales para esa búsqueda.</p>}
    </>
  );
}

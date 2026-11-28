"use client";

import { ArrowDown, CalendarDays, CircleHelp, ClipboardList, Clock3, Cross, FolderOpen, MapPin, MessagesSquare, Phone, ScanLine, UsersRound } from "lucide-react";
import { TeamGallery } from "./team";
import { ScrollPanels, SectionTextMotion } from "./motion";
import { useRef, useState } from "react";
import { Booking, treatments, type Selection } from "./booking";
import { Header } from "./header";
import { ContactForm } from "./contact-form";
import { Reviews } from "./reviews";
import { WhatsAppButton, WhatsAppPreview } from "./whatsapp";
import { RevealText, SectionLead, SectionTitle } from "./reveal-text";

export default function Home() {
  const [selection, setSelection] = useState<Selection>({ service: "", person: "" });

  const whatsappDialog = useRef<HTMLDialogElement>(null);
  const openWhatsApp = () => whatsappDialog.current?.showModal();

  return (
    <>
<a className="skip" href="#contenido">Ir al contenido</a>
<Header />
<div className="opening" aria-hidden="true">
  <div className="opening-brand">
    <div className="opening-scan"><ScanLine size={70} strokeWidth={1} /><Cross size={24} strokeWidth={1.3} /></div>
    <span>Clínica <em>Codas.</em></span>
  </div>
</div>
<main id="contenido" className="scroll-panels">
<ScrollPanels />
<SectionTextMotion />
<div className="panel-anchor" id="inicio" />
<section className="hero scroll-panel" aria-labelledby="titulo">
<div className="hero-photo" role="img" aria-label="Imagen ilustrativa de un consultorio blanco con vidrio esmerilado y sillón dental"></div>
<div className="hero-interior wrap">
<div className="hero-copy">
<p className="eyebrow hero-kicker"><span className="pin" aria-hidden="true"></span> <RevealText text="DEMO DE CLÍNICA ODONTOLÓGICA" start={1060} interval={12} /></p>
<h1 id="titulo">
  <span><RevealText text="Tu sonrisa," start={1330} interval={42} /></span>{" "}
  <em><RevealText text="bien cuidada." start={1810} interval={42} /></em>
</h1>
<p className="intro"><RevealText text="Prevención, estética y tratamientos dentales con un equipo que te acompaña desde la primera consulta." start={2240} interval={36} byWord /></p>
<div className="hero-actions flex flex-wrap gap-2.5">
  <a className="button" href="#agenda"><CalendarDays size={17} aria-hidden="true" /> Agendar consulta</a>
  <a className="button secondary" href="#especialidades"><ArrowDown size={17} aria-hidden="true" /><span className="hero-specialties-label">Ver especialidades</span></a>
  <WhatsAppButton onClick={openWhatsApp} />
</div>
</div>
</div>
</section>
<div className="panel-anchor" id="especialidades" />
<section className="scroll-panel treatment-panel" aria-labelledby="treatments-title">
<div className="panel-content wrap">
<div className="quick wrap glass">
<a href="#contacto"><span className="symbol"><MapPin size={20} aria-hidden="true" /></span><span><strong>Ubicación y contacto</strong><small>Información de demostración</small></span></a>
<a href="#equipo"><span className="symbol"><UsersRound size={20} aria-hidden="true" /></span><span><strong>Conocé a las profesionales</strong><small>Elegí con quién consultar</small></span></a>
<a href="#visita"><span className="symbol"><Clock3 size={20} aria-hidden="true" /></span><span><strong>¿Es tu primera visita?</strong><small>Prepará tu consulta</small></span></a>
</div>
<div className="treatment-content">
<div className="section-head mb-7 gap-6"><div><p className="eyebrow">TRATAMIENTOS</p><SectionTitle id="treatments-title" first="Cuidados para" second="cada sonrisa." /></div><SectionLead text="Explorá las áreas de atención y elegí el motivo de tu consulta." /></div>
<ul className="services" aria-label="Tratamientos disponibles" role="list">
  {treatments.map(({ name, description, Icon }) => (
    <li className="service" key={name}>
      <Icon className="service-icon" size={25} strokeWidth={1.55} aria-hidden="true" />
      <div className="service-description">
        <h3>{name}</h3>
        <p>{description}</p>
      </div>
      <a className="text-link service-link" href="#agenda" onClick={() => setSelection({ service: name, person: "" })}>
        Consultar<span className="sr"> por {name}</span>
      </a>
    </li>
  ))}
</ul>
</div></div></section>
<div className="panel-anchor" id="equipo" />
<section className="team-band scroll-panel" aria-labelledby="team-title"><div className="panel-content wrap">
<div className="section-head mb-7 gap-6"><div><p className="eyebrow">EQUIPO</p><SectionTitle id="team-title" first="Conocé a tus" second="profesionales." /></div><SectionLead text="Equipo ficticio con retratos generados para la demo. Seleccioná una ficha para ver su especialidad." /></div>
<TeamGallery onBook={person => setSelection({ service: "", person })} />
</div></section>
<div className="panel-anchor" id="visita" />
<section className="scroll-panel visit-panel" aria-labelledby="visit-title"><div className="panel-content wrap visit">
<div><p className="eyebrow"><ClipboardList size={16} aria-hidden="true" /> PRIMERA VISITA</p><SectionTitle id="visit-title" first="Empecemos por" second="una evaluación." /><SectionLead text="Qué esperar de tu primera consulta en Codas." /><a className="button section-cta" href="#agenda" onClick={() => setSelection({ service: "Evaluación inicial", person: "" })}><CalendarDays size={17} aria-hidden="true" /> Agendar primera visita</a></div>
<ul className="visit-stages" aria-label="Momentos de la primera visita" role="list">
  <li>
    <FolderOpen className="visit-icon" size={25} strokeWidth={1.55} aria-hidden="true" />
    <div><h3>Antes de venir</h3><p>Elegí el motivo de consulta. Si tenés estudios dentales previos, podés traerlos.</p></div>
  </li>
  <li>
    <MessagesSquare className="visit-icon" size={25} strokeWidth={1.55} aria-hidden="true" />
    <div><h3>Durante la consulta</h3><p>Contanos qué te preocupa y preguntá por las opciones, los tiempos y los costos.</p></div>
  </li>
  <li>
    <CalendarDays className="visit-icon" size={25} strokeWidth={1.55} aria-hidden="true" />
    <div><h3>Después de la consulta</h3><p>Revisá con el equipo qué sigue y si hace falta coordinar otra visita.</p></div>
  </li>
</ul>
</div></section>
<div className="panel-anchor" id="agenda" />
<section className="scroll-panel booking-panel" aria-labelledby="booking-title"><div className="panel-content"><Booking selection={selection} /></div></section>
<Reviews />
<div className="panel-anchor" id="preguntas" />
<section className="scroll-panel faq-panel" aria-labelledby="faq-title"><div className="panel-content wrap faq"><div><p className="eyebrow"><CircleHelp size={16} aria-hidden="true" /> PREGUNTAS FRECUENTES</p><SectionTitle id="faq-title" first="Antes de" second="venir." inline /><div className="section-cta"><WhatsAppButton onClick={openWhatsApp} /></div></div><div>
<details><summary>¿Cómo se confirma un turno?</summary><p>La demo permite elegir una fecha y una franja de ejemplo. Para coordinar una cita real, consultá la disponibilidad con recepción.</p></details>
<details><summary>¿Cuánto cuesta una consulta?</summary><p>Consultá el valor de la evaluación y las formas de pago con recepción antes de venir.</p></details>
<details><summary>¿Dónde queda la clínica?</summary><p>La ubicación de esta demo es ficticia.</p></details>
<details><summary>¿Hay atención en otros idiomas?</summary><p>Para una clínica real, los idiomas disponibles pueden indicarse en la ficha de cada profesional.</p></details>
</div></div></section>
<div className="panel-anchor" id="contacto" />
<section className="scroll-panel contact-panel" aria-labelledby="contact-title">
  <div className="panel-content wrap contact-layout">
    <div className="contact glass">
      <div>
        <p className="eyebrow"><MapPin size={16} aria-hidden="true" /> UBICACIÓN Y CONTACTO</p>
        <SectionTitle id="contact-title" first="Visitá" second="Codas." inline />
        <ContactForm />
      </div>
      <div className="contact-location">
        <iframe
          className="contact-map"
          title="Google Maps de Asunción, ubicación de referencia para la demo"
          src="https://maps.google.com/maps?q=Asunci%C3%B3n%2C%20Paraguay&z=12&output=embed"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
        <div className="contact-details">
          <div>
            <h3 className="inline-icon"><MapPin size={18} aria-hidden="true" /> Asunción, Paraguay</h3>
            <SectionLead text="Ubicación de referencia para la demo." />
            <a className="text-link" href="https://www.google.com/maps/search/?api=1&query=Asunci%C3%B3n%2C+Paraguay" target="_blank" rel="noopener noreferrer">Abrir en Google Maps</a>
          </div>
          <div>
            <h3 className="inline-icon"><Phone size={18} aria-hidden="true" /> Recepción</h3>
            <p>Agendamiento de demostración.</p>
            <div className="flex flex-wrap gap-2.5"><a className="button" href="#agenda"><CalendarDays size={17} aria-hidden="true" /> Probar agendamiento</a><WhatsAppButton onClick={openWhatsApp} /></div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <footer className="wrap contact-footer">
    <a className="brand" href="#inicio" aria-label="Clínica Codas, inicio"><span className="mark" aria-hidden="true">✳</span><span><small>CLÍNICA</small>codas<span className="dot">.</span></span></a>
    <small>Demo privada · eien innovations tech</small>
  </footer>
</section>
</main>
<WhatsAppButton floating onClick={openWhatsApp} />
<WhatsAppPreview dialog={whatsappDialog} />
    </>
  );
}

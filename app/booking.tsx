"use client";

import { Activity, ClipboardCheck, Cross, Microscope, ScanLine, Sparkles } from "lucide-react";
import { SectionLead, SectionTitle } from "./reveal-text";
import { useRef, useState, type FormEvent } from "react";

import { roster, specialties } from "./demo-data";

const professionals = roster.map(({ name }) => name);
const treatmentDetails = [
  ["Una primera visita para revisar tu salud bucal y conversar sobre tus opciones.", ClipboardCheck],
  ["Consultas, limpiezas y atención de caries para cuidar tu salud bucal.", Activity],
  ["Evaluación de las opciones estéticas, incluido el blanqueamiento profesional.", Sparkles],
  ["Consulta para evaluar alternativas de reemplazo de dientes.", ScanLine],
  ["Evaluación de conductos radiculares con un enfoque microscópico.", Microscope],
  ["Evaluación de procedimientos quirúrgicos dentales.", Cross],
] as const;

export const treatments = specialties.map((name, index) => ({
  name,
  description: treatmentDetails[index][0],
  Icon: treatmentDetails[index][1],
  professionals: roster.filter(member => member.specialty === name).map(member => member.name),
}));

export type Selection = { service: string; person: string };

const localDate = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Asuncion" });
const displayDate = new Intl.DateTimeFormat("es-PY", { dateStyle: "long", timeZone: "UTC" });

export function Booking({ selection }: { selection: Selection }) {
  const [previousSelection, setPreviousSelection] = useState(selection);
  const [choices, setChoices] = useState(selection);
  const [summary, setSummary] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const edit = useRef<HTMLButtonElement>(null);

  if (previousSelection !== selection) {
    setPreviousSelection(selection);
    setChoices(selection);
  }

  const matchingProfessionals = treatments.find(({ name }) => name === choices.service)?.professionals ?? professionals;
  const matchingTreatments = treatments.filter(treatment => !choices.person || treatment.professionals.includes(choices.person));

  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const dateField = event.currentTarget.elements.namedItem("date") as HTMLInputElement;
    dateField.min = localDate.format(new Date());
    if (!event.currentTarget.reportValidity()) return;

    setConfirmed(false);
    setSummary({
      Tratamiento: choices.service,
      Profesional: choices.person ? choices.person : "Según disponibilidad",
      "Fecha preferida": displayDate.format(new Date(dateField.value)),
      "Franja preferida": String(values.get("period")),
    });
    dialog.current?.showModal();
  }

  return (
    <>
      <div className="wrap booking glass">
        <div>
          <p className="eyebrow">SOLICITUD DE TURNO</p>
          <SectionTitle id="booking-title" first="Agendá tu" second="consulta." />
          <SectionLead text="Elegí un tratamiento, una profesional y tu disponibilidad." />
          <p className="notice">Agenda de demostración. Podés probarla sin ingresar datos personales. Las fechas y franjas son preferencias de ejemplo.</p>
        </div>
        <form className="grid content-start gap-3" onSubmit={review}>
          <label>Motivo de consulta
            <select name="service" required value={choices.service} onChange={event => setChoices({ ...choices, service: event.target.value })}>
              <option value="">Elegí un tratamiento</option>
              {matchingTreatments.map(({ name }) => <option key={name}>{name}</option>)}
            </select>
          </label>
          <label>Profesional
            <select name="person" value={choices.person} onChange={event => setChoices({ ...choices, person: event.target.value })}>
              <option value="">Según disponibilidad</option>
              {matchingProfessionals.map(name => <option key={name} value={name}>{name}</option>)}
            </select>
          </label>
          <div className="form-cols">
            <label>Fecha preferida<input type="date" name="date" required onFocus={event => { event.currentTarget.min = localDate.format(new Date()); }} /></label>
            <label>Franja preferida
              <select name="period" required defaultValue="">
                <option value="">Elegí una franja</option><option>Mañana</option><option>Tarde</option>
              </select>
            </label>
          </div>
          <button className="button" type="submit">Revisar solicitud</button>
        </form>
      </div>
      <dialog ref={dialog} aria-labelledby="summary-title">
        <form method="dialog" className="dialog-close"><button className="secondary" aria-label="Cerrar resumen">×</button></form>
        <p className="eyebrow">AGENDA DEMO</p>
        <h2 id="summary-title">Tu solicitud</h2>
        <dl>{Object.entries(summary).map(([label, value]) => (
          <div className="contents" key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}</dl>
        <p role="status">{confirmed ? "Simulación completada. El turno real se coordina con recepción." : "Revisá los datos antes de simular la solicitud."}</p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <button className="button" hidden={confirmed} onClick={() => { setConfirmed(true); edit.current?.focus(); }}>Simular solicitud</button>
          <form method="dialog"><button ref={edit} className="secondary">{confirmed ? "Cerrar" : "Editar"}</button></form>
        </div>
      </dialog>
    </>
  );
}

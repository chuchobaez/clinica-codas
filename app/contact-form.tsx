"use client";

import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  }

  return (
    <form className="contact-form" aria-labelledby="contact-form-title" aria-describedby="contact-form-note"
      onSubmit={submit} onInput={() => setSubmitted(false)}>
      <h3 id="contact-form-title">Escribinos</h3>
      <p id="contact-form-note">Probá el formulario con datos ficticios. El envío es simulado.</p>
      <div className="contact-fields">
        <label>Nombre<input type="text" placeholder="Ana Ejemplo" required maxLength={100} /></label>
        <label>Correo<input type="email" placeholder="ana@example.com" required maxLength={254} /></label>
        <label className="contact-phone">Teléfono (opcional)<input type="tel" inputMode="tel" placeholder="Número de ejemplo" maxLength={32} /></label>
      </div>
      <label>Mensaje<textarea rows={3} placeholder="¿En qué podemos ayudarte?" required maxLength={1500} /></label>
      <button className="button" type="submit"><Send size={17} aria-hidden="true" /> Enviar consulta</button>
      <p className="contact-status" role="status">{submitted ? "Simulación completada. Tu mensaje no se envió." : ""}</p>
    </form>
  );
}

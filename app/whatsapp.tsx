import type { RefObject } from "react";
import { CalendarDays, X } from "lucide-react";

function WhatsAppIcon({ size = 21 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 0a11.86 11.86 0 0 0-10.2 17.91L.17 24l6.25-1.64A11.9 11.9 0 1 0 12.04 0Zm0 21.78a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.71.97.99-3.61-.24-.37a9.9 9.9 0 1 1 8.36 4.6Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.28-.1-.47-.15-.67.15s-.77.97-.94 1.17c-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47a9 9 0 0 1-1.65-2.06c-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.11.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35Z" />
    </svg>
  );
}

export function WhatsAppButton({ onClick, floating = false }: { onClick: () => void; floating?: boolean }) {
  return (
    <button type="button" className={floating ? "button whatsapp-float" : "button secondary whatsapp-action"}
      aria-label={floating ? "WhatsApp de demostración" : undefined}
      aria-controls="whatsapp-preview" aria-haspopup="dialog" onClick={onClick}>
      <WhatsAppIcon size={floating ? 24 : 17} />
      {!floating && "WhatsApp"}
    </button>
  );
}

export function WhatsAppPreview({ dialog }: { dialog: RefObject<HTMLDialogElement | null> }) {
  return (
    <dialog className="whatsapp-preview" id="whatsapp-preview" ref={dialog} aria-labelledby="whatsapp-title">
      <form className="dialog-close" method="dialog">
        <button className="secondary" aria-label="Cerrar vista previa"><X size={20} aria-hidden="true" /></button>
      </form>
      <p className="eyebrow"><WhatsAppIcon size={17} /> WHATSAPP DEMO</p>
      <h2 id="whatsapp-title">Mensaje de consulta</h2>
      <blockquote>Hola, Clínica Codas. Me gustaría consultar por un turno para una primera visita.</blockquote>
      <p>Este es un mensaje de ejemplo. Podés probar el agendamiento desde la demo.</p>
      <a className="button" href="#agenda" onClick={() => dialog.current?.close()}><CalendarDays size={17} aria-hidden="true" /> Probar agendamiento</a>
    </dialog>
  );
}

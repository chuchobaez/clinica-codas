import { ClipboardList, MessageSquareText, Star } from "lucide-react";
import { SectionLead, SectionTitle } from "./reveal-text";

const reviews = [
  { quote: "Me explicaron cómo era la primera consulta y pude hacer todas mis preguntas.", stars: 5 },
  { quote: "Pude elegir la especialidad antes de pedir turno. Eso me ayudó a saber por dónde empezar.", stars: 5 },
  { quote: "Me orientaron para la próxima visita y me dijeron qué estudios podía llevar.", stars: 4 },
];

export function Reviews() {
  return (
    <>
      <div className="panel-anchor" id="resenas" />
      <section className="scroll-panel review-panel" aria-labelledby="reviews-title">
        <div className="panel-content wrap">
          <div className="section-head mb-7 gap-6">
            <div>
              <p className="eyebrow"><MessageSquareText size={16} aria-hidden="true" /> RESEÑAS</p>
              <SectionTitle id="reviews-title" first="La experiencia" second="de la consulta." />
            </div>
            <SectionLead text="Reseñas ilustrativas para la demo. Los textos y las calificaciones son ficticios." />
          </div>
          <div className="review-grid">
            {reviews.map(({ quote, stars }) => (
              <figure className="review-card glass" key={quote}>
                <div className="review-stars" role="img" aria-label={`${stars} de 5 estrellas, calificación de ejemplo`}>
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star key={index} size={18} fill={index < stars ? "currentColor" : "none"} aria-hidden="true" />
                  ))}
                </div>
                <blockquote>“{quote}”</blockquote>
                <figcaption>Reseña de ejemplo</figcaption>
              </figure>
            ))}
          </div>
          <a className="button secondary section-cta" href="#visita"><ClipboardList size={17} aria-hidden="true" /> Prepará tu primera visita</a>
        </div>
      </section>
    </>
  );
}

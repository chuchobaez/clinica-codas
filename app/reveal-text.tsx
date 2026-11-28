import type { CSSProperties } from "react";

export function RevealText({ text, start, interval, byWord = false }: {
  text: string;
  start: number;
  interval: number;
  byWord?: boolean;
}) {
  const words = text.split(" ");

  function delay(index: number): CSSProperties {
    return { animationDelay: `${start + index * interval}ms` };
  }

  let offset = 0;
  return (
    <>
      <span className="sr">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => {
          const wordStart = offset;
          offset += word.length + 1;
          return (
            <span key={index}>
              {index > 0 ? " " : ""}
              {byWord ? (
                <span className="type-glyph" style={delay(index)}>{word}</span>
              ) : (
                <span className="type-word">
                  {Array.from(word, (letter, position) => (
                    <span className="type-glyph" key={position} style={delay(wordStart + position)}>{letter}</span>
                  ))}
                </span>
              )}
            </span>
          );
        })}
      </span>
    </>
  );
}

export function SectionTitle({ id, first, second, inline = false }: {
  id: string;
  first: string;
  second: string;
  inline?: boolean;
}) {
  return (
    <h2 id={id} data-type-in>
      <RevealText text={first} start={0} interval={25} />
      {inline ? " " : <br />}
      <em><RevealText text={second} start={first.length * 25 + 45} interval={25} /></em>
    </h2>
  );
}

export function SectionLead({ text }: { text: string }) {
  return <p data-type-in><RevealText text={text} start={180} interval={28} byWord /></p>;
}

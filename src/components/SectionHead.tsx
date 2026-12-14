import Reveal from "./Reveal";

export default function SectionHead({ index, title, note }: { index: string; title: string; note?: string }) {
  return (
    <Reveal className="section-head">
      <span className="mono section-head__index">{index}</span>
      <h2 className="section-head__title">{title}</h2>
      {note && <p className="section-head__note">{note}</p>}
    </Reveal>
  );
}

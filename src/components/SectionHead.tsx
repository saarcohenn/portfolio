import Reveal from "./Reveal";

export default function SectionHead({ title, note }: { title: string; note?: string }) {
  return (
    <Reveal className="section-head">
      <h2 className="section-head__title">{title}</h2>
      {note && <p className="section-head__note">{note}</p>}
    </Reveal>
  );
}

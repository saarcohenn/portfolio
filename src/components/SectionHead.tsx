import Reveal from "./Reveal";
import Avatar, { type Pose } from "./Avatar";

export default function SectionHead({ title, note, pose }: { title: string; note?: string; pose?: Pose }) {
  return (
    <Reveal className={`section-head${pose ? " section-head--avatar" : ""}`}>
      <h2 className="section-head__title">{title}</h2>
      {note && <p className="section-head__note">{note}</p>}
      {pose && <Avatar pose={pose} className="avatar--section" />}
    </Reveal>
  );
}

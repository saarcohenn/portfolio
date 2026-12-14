import { useRef } from "react";
import { useInView } from "motion/react";

/* A deliberately generic picture of the kind of system I work on at Yedioth Tech:
   how an article gets from an editor to a reader, and where the AI assist sits.
   No internal names, vendors, hosts or numbers. */
const path = [
  { title: "Editors", note: "write and publish" },
  { title: "CMS", note: "content and workflow" },
  { title: "Queue", note: "background jobs" },
  { title: "Page generator", note: "server-side rendering" },
  { title: "Cache layers", note: "edge and origin" },
  { title: "Readers", note: "web and apps" },
];

export default function PipelineDiagram() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });

  return (
    <figure ref={ref} className={`pipe ${inView ? "is-live" : ""}`}>
      <ol className="pipe__path" aria-label="From editor to reader">
        {path.map((n, i) => (
          <li key={n.title} className="pipe__node" style={{ ["--i" as string]: i }}>
            <strong>{n.title}</strong>
            <span>{n.note}</span>
          </li>
        ))}
      </ol>
      <div className="pipe__ai">
        <span className="pipe__branch" aria-hidden />
        <div className="pipe__node pipe__node--ai">
          <strong>AI assist <em className="pipe__from">· from the CMS</em></strong>
          <span>summaries, SEO, spelling, tags · any model provider</span>
        </div>
      </div>
      <figcaption>A simplified picture of the kind of system I work on. Names and details are left out.</figcaption>
    </figure>
  );
}

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { dur, ease } from "../motion";

/* A small working model of the kind of system I work on at Yedioth Tech.
   Publish a story, open it as a reader, or ask the AI, and follow what happens.
   Deliberately generic: no internal names, vendors or hosts. */

type Id = "ai" | "editors" | "cms" | "queue" | "generator" | "cache" | "readers";
type Model = "A" | "B";
type Step = { at: Id; say: string; cached?: boolean };
type Run = { action: Action; steps: Step[]; i: number };
type Action = "publish" | "read" | "ask";

const nodes: { id: Id; title: string; note: string; about: string }[] = [
  {
    id: "ai",
    title: "AI assist",
    note: "text, tags, speech, images",
    about: "One layer for summaries, SEO, tags, proofreading, read-aloud and image enhancement. It works with any model provider, so changing the model takes no deploy.",
  },
  { id: "editors", title: "Editors", note: "write and publish", about: "The newsroom. The AI features save editors 100+ hours a week." },
  { id: "cms", title: "CMS", note: "content and workflow", about: "The Django system where stories are written and managed. I own it, including the AI features inside it." },
  { id: "queue", title: "Queue", note: "background jobs", about: "Slow work runs here, out of the editor's way: backups, AI updates, clearing caches. I designed it on RabbitMQ." },
  { id: "generator", title: "Page generator", note: "server-side rendering", about: "Builds pages on the server. I own it together with the CMS: 2M+ requests a day." },
  { id: "cache", title: "Cache layers", note: "", about: "Finished pages wait here, close to the reader. Multi-layer caching cut page generation time by 90%." },
  { id: "readers", title: "Readers", note: "web and apps", about: "People reading Ynet and Calcalist, on the web and in the apps." },
];

const actions: { id: Action; label: string }[] = [
  { id: "publish", label: "Publish a story" },
  { id: "read", label: "Open it as a reader" },
  { id: "ask", label: "Ask the AI" },
];

function stepsFor(action: Action, cached: boolean, model: Model): Step[] {
  if (action === "publish")
    return [
      { at: "editors", say: "An editor presses publish." },
      { at: "cms", say: "The CMS saves the story and hands the slow work to the queue." },
      { at: "queue", say: "The queue clears old copies in the background. The editor doesn't wait." },
      { at: "cache", say: "The old page is gone. Now open the story as a reader.", cached: false },
    ];
  if (action === "ask")
    return [
      { at: "editors", say: "An editor asks for help with a story." },
      { at: "cms", say: "The CMS picks the prompt and the model from its settings." },
      { at: "ai", say: `Model ${model} writes a suggestion.` },
      { at: "cms", say: "The suggestion comes back into the CMS." },
      { at: "editors", say: `Done. Switch to model ${model === "A" ? "B" : "A"} and ask again: same request, no deploy.` },
    ];
  if (cached)
    return [
      { at: "readers", say: "Another reader opens the story." },
      { at: "cache", say: "A finished copy is already here." },
      { at: "readers", say: "It arrives with nothing to build. That is how page generation time dropped by 90%." },
    ];
  return [
    { at: "readers", say: "A reader opens the story." },
    { at: "cache", say: "No copy yet, so the request goes on." },
    { at: "generator", say: "The page generator builds the page." },
    { at: "cache", say: "The finished page is kept for the next reader.", cached: true },
    { at: "readers", say: "The page arrives. Open it again and it takes a shortcut." },
  ];
}

const STEP_MS = 1900; // long enough to read one line
const HINT = "Pick an action and follow it, or press any box.";

export default function PipelineDiagram() {
  const stage = useRef<HTMLDivElement>(null);
  const els = useRef<Partial<Record<Id, HTMLElement | null>>>({});
  const [spots, setSpots] = useState<Partial<Record<Id, { x: number; y: number }>>>({});
  const [run, setRun] = useState<Run | null>(null);
  const [picked, setPicked] = useState<Id | null>(null);
  const [cached, setCached] = useState(false);
  const [model, setModel] = useState<Model>("A");

  // The dot rests in the top corner of a box, so it needs to know where the boxes are.
  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const measure = () => {
      const next: typeof spots = {};
      for (const { id } of nodes) {
        const n = els.current[id];
        if (n) next[id] = { x: n.offsetLeft + n.offsetWidth - 20, y: n.offsetTop + 12 };
      }
      setSpots(next);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const step = run?.steps[run.i];
  const last = !!run && run.i === run.steps.length - 1;

  useEffect(() => {
    if (step?.cached !== undefined) setCached(step.cached);
    if (!run || last) return;
    const t = setTimeout(() => setRun((r) => (r === run ? { ...r, i: r.i + 1 } : r)), STEP_MS);
    return () => clearTimeout(t);
  }, [run, step, last]);

  const start = (action: Action) => {
    setPicked(null);
    setRun({ action, steps: stepsFor(action, cached, model), i: 0 });
  };
  const pick = (id: Id) => {
    setRun(null);
    setPicked((p) => (p === id ? null : id));
  };

  const at = step?.at ?? picked ?? "editors";
  const spot = spots[at];
  const passed = new Set(run?.steps.slice(0, run.i).map((s) => s.at));
  const caption = step?.say ?? nodes.find((n) => n.id === picked)?.about ?? HINT;

  return (
    <figure className="pipe" aria-label="A working model: how a story gets from an editor to a reader">
      <div className="pipe__actions">
        {actions.map((a) => (
          <button key={a.id} type="button" className="pipe__action" aria-pressed={run?.action === a.id} onClick={() => start(a.id)}>
            {a.label}
          </button>
        ))}
      </div>

      <div className="pipe__stage" ref={stage}>
        {nodes.map((n) => (
          <div
            key={n.id}
            ref={(el) => {
              els.current[n.id] = el;
            }}
            className={`pipe__node pipe__node--${n.id} ${at === n.id && (run || picked) ? "is-at" : passed.has(n.id) ? "is-passed" : ""}`}
          >
            <button type="button" className="pipe__pick" aria-pressed={picked === n.id} onClick={() => pick(n.id)}>
              <strong>{n.title}</strong>
              <span>{n.id === "cache" ? (cached ? "copy ready" : "empty") : n.note}</span>
            </button>
            {n.id === "ai" && (
              <div className="pipe__models" role="group" aria-label="Model">
                {(["A", "B"] as const).map((m) => (
                  <button key={m} type="button" aria-pressed={model === m} onClick={() => setModel(m)}>
                    Model {m}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
        {spot && (
          <motion.span
            className="pipe__dot"
            aria-hidden
            initial={false}
            animate={{ x: spot.x, y: spot.y }}
            transition={{ duration: dur.base, ease }}
          />
        )}
      </div>

      <p className="pipe__say" role="status">
        {run && (
          <span className="mono pipe__count" aria-hidden>
            {run.i + 1}/{run.steps.length}
          </span>
        )}
        {caption}
      </p>
      <figcaption>A simplified model of the kind of system I work on. Names and details are left out.</figcaption>
    </figure>
  );
}

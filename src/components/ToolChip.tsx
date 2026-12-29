import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";

/* A chip that holds a few tools. Hover, tap or Enter opens a small card with all of them,
   so the row keeps its shape. */
export default function ToolChip({ label, items }: { label: string; items: string[] }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLLIElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const pointer = useRef("");
  const id = useId();

  // Keep the card inside the list's width, and let it grow out of the chip.
  useLayoutEffect(() => {
    const li = root.current;
    const el = card.current;
    const list = li?.parentElement;
    if (!open || !li || !el || !list) return;
    const start = li.offsetLeft - list.offsetLeft;
    const shift = Math.min(0, list.clientWidth - (start + el.offsetWidth));
    el.style.left = `${shift}px`;
    el.style.transformOrigin = `${li.offsetWidth / 2 - shift}px 100%`;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <li
      ref={root}
      className={`tool ${open ? "is-open" : ""}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <button
        type="button"
        className="chip tool__chip"
        aria-expanded={open}
        aria-controls={id}
        onPointerDown={(e) => {
          pointer.current = e.pointerType;
        }}
        onClick={() => {
          // The mouse already opened it on hover, so a click must not close it again.
          setOpen(pointer.current === "mouse" ? true : !open);
          pointer.current = "";
        }}
      >
        {label}
        <span className="tool__more" aria-hidden>
          +{items.length}
        </span>
      </button>
      <div ref={card} id={id} className="tool__card">
        <ul className="tool__items" aria-label={label}>
          {items.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </li>
  );
}

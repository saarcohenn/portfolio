// A text link whose label slides up to reveal a second one on hover/focus.
// Screen readers only hear the first label.
export default function SwapLink({
  label,
  hover,
  ...rest
}: { label: string; hover: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className="link swap" {...rest}>
      <span className="swap__a">{label}</span>
      <span className="swap__b" aria-hidden>
        {hover}
      </span>
    </a>
  );
}

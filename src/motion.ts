// Shared motion tokens: one curve and a few durations, so everything moves alike.
export const ease = [0.22, 1, 0.36, 1] as const; // strong ease-out
export const dur = { fast: 0.25, base: 0.6, slow: 0.9 };

export const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: dur.base, ease } },
};

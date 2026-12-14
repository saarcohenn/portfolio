// Saar's avatar clips (made in Veo from his own avatar images), cropped square.
// Loops play while a section is on screen; each transition starts on the last
// frame of the loop before it and ends on the first frame of the loop after it.
export type Pose = "wave" | "laptop" | "coffee" | "salsa" | "portrait";

export const poses: Pose[] = ["wave", "laptop", "coffee", "salsa", "portrait"];

// Loop clip number per pose, and the transition clip that leads into each pose.
export const loopClip: Record<Pose, number> = { wave: 1, laptop: 3, coffee: 5, salsa: 7, portrait: 9 };
export const transitionInto: Partial<Record<Pose, number>> = { laptop: 2, coffee: 4, salsa: 6, portrait: 8 };

// The section each pose belongs to, top to bottom.
export const sectionFor: Record<Pose, string> = {
  wave: "top",
  laptop: "experience",
  coffee: "work",
  salsa: "about",
  portrait: "contact",
};

export const alt: Record<Pose, string> = {
  wave: "Cartoon Saar waving hello",
  laptop: "Cartoon Saar writing code at a laptop",
  coffee: "Cartoon Saar holding a coffee and pointing",
  salsa: "Cartoon Saar dancing salsa",
  portrait: "Cartoon Saar smiling",
};

export const clipSrc = (n: number, ext: "mp4" | "webm" | "webp") =>
  `${import.meta.env.BASE_URL}avatar/flow/s${n}.${ext}`;

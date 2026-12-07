export const workSections = [
  { label: "Concert", id: "concert" },
  { label: "Installations", id: "installations" },
  { label: "Screen", id: "film-work" },
  { label: "Game Music", id: "game-music" },
  { label: "More Music", id: "audio-tracks" }
] as const;

type AudioWork = {
  id: string;
  title: string;
  credit: string;
  audioUrl?: string;
  audioLabel?: string;
  programUrl?: string;
  legacyIds?: string[];
};

export const fractured: AudioWork = {
  id: "fractured",
  title: "Fractured",
  credit: "Premiered by the Juilliard Orchestra, conducted by Jeffrey Milarsky.",
  audioUrl: "/audio/concert/fractured-opening.mp3",
  audioLabel: "Opening excerpt",
  programUrl: "https://www.juilliard.edu/sites/default/files/12.10_composers_concert_accessible.pdf"
};

export const serenity: AudioWork = {
  id: "serenity",
  legacyIds: ["emerging-from-the-cave", "tranquility"],
  title: "Serenity",
  credit: "A cue in development for an art exhibition.",
  audioUrl: "/audio/installations/serenity.flac",
  audioLabel: "Full mix"
};

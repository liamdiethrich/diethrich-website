export type NormalTrack = {
  type: "normal";
  title: string;
  mood: string;
  audioUrl?: string;
  image?: string;
};

export type IntensityLayerKey = "ambient" | "intense" | "veryIntense";

export type IntensityLayerMap<T> = Record<IntensityLayerKey, T>;

export type LayeredTrack = {
  type: "layered";
  title: string;
  mood: string;
  layers: IntensityLayerMap<string>;
  videoLayers: IntensityLayerMap<string>;
  posterImage?: string;
  layerStartOffsets?: IntensityLayerMap<number>;
  layerLeadInSilence?: IntensityLayerMap<number>;
  loopDuration?: number;
};

export type GameTrack = NormalTrack | LayeredTrack;

// Keep the audio layer mapping explicit. The shared "Combat" prefix appears in all three filenames,
// so keyword-based inference can misclassify the ambient layer as very intense.
export const intensityDemoAudioLayers: IntensityLayerMap<string> = {
  ambient: "/audio/intensity-demo/Diethrich.Liam.Combat.Layer.Three.Ambient.wav",
  intense: "/audio/intensity-demo/Diethrich.Liam.Combat.Layer.Two.Intense.wav",
  veryIntense: "/audio/intensity-demo/Diethrich.Liam.Combat.Layer.Three.Combat.mp3"
};

export const intensityDemoVideoLayers: IntensityLayerMap<string> = {
  ambient: "/video/intensity-demo/ambient.mp4",
  intense: "/video/intensity-demo/intense.mp4",
  veryIntense: "/video/intensity-demo/very-intense.mp4"
};

export const layeredIntensityDemoTrack: LayeredTrack = {
  type: "layered",
  title: "Layered Intensity Demo",
  mood: "Adaptive Combat System",
  layers: intensityDemoAudioLayers,
  videoLayers: intensityDemoVideoLayers,
  posterImage: "/images/game-music/ashes-and-steel.jpg",
  layerStartOffsets: {
    // Keep intro section while trimming only the accidental pre-note artifact on very intense.
    ambient: 0,
    intense: 0,
    veryIntense: 0.21
  },
  layerLeadInSilence: {
    // 29s–53s bass activity aligns best when the ambient layer enters 5.52s after transport start.
    ambient: 5.52,
    intense: 0,
    veryIntense: 0
  },
  // One full outro bar was still slipping through. End on the prior shared downbeat so the
  // repeat returns on the same bass F instead of including the first outro bar.
  loopDuration: 147.331
};

export const smokeBreakMenuTrack: NormalTrack = {
  type: "normal",
  title: "Smoke Break! Menu Music",
  mood: "Menu Music",
  audioUrl: "/audio/game-music/smoke-break-menu-music.m4a",
  image: "/images/game-music/smoke-break-menu-music.jpg"
};

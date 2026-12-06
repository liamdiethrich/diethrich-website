export function AudioSample({ src, label }: { src: string; label: string }) {
  return <audio aria-label={label} className="block h-11 w-full max-w-md" controls preload="none" src={src} />;
}

export function ScreenClipAudio({ src, title }: { src: string; title: string }) {
  return (
    <details className="pt-2">
      <summary className="min-h-11 w-fit cursor-pointer py-2.5 font-heading text-[0.98rem] uppercase tracking-[0.13em] underline decoration-ink/[0.35] underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
        Listen to clip audio
      </summary>
      <AudioSample src={src} label={"Clip audio for " + title} />
    </details>
  );
}

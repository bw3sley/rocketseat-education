import { useEffect, useRef } from "react";

interface AudioPlayerProps {
  src: string | null;
}

export function AudioPlayer({ src }: AudioPlayerProps) {
  const captionAudio = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (captionAudio.current && src) {
      captionAudio.current.pause();
      captionAudio.current.load();
      captionAudio.current.play();
    }
  }, [src]);

  if (!src) {
    return null;
  }

  return (
    <audio ref={captionAudio} className="hidden">
      <source src={src} />
    </audio>
  );
}

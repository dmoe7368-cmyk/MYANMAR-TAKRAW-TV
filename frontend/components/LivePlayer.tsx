"use client";

import { useEffect, useRef } from "react";

type LivePlayerProps = { src?: string };

export default function LivePlayer({ src }: LivePlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // HLS playback integration will be added in the streaming phase.
    // Use an authorized HLS URL only.
    if (videoRef.current && src) videoRef.current.src = src;
  }, [src]);

  return (
    <video
      ref={videoRef}
      controls
      playsInline
      className="aspect-video w-full rounded-xl bg-black"
      aria-label="Live match video"
    />
  );
}

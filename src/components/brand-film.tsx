"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
const Video = dynamic(() => import("./video-embed"), {
  ssr: false,
  loading: () => (
    <p className="film-loading" role="status">
      Loading Baltic Stone film…
    </p>
  ),
});
export default function BrandFilm() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className={`brand-film ${playing ? "is-playing" : ""}`}>
      {playing ? (
        <>
          <Video />
          <button className="film-close" onClick={() => setPlaying(false)}>
            Close video
          </button>
        </>
      ) : (
        <>
          <Image
            src="/images/kitchen-other.jpg"
            alt="Stone kitchen islands and matching splashback from the Baltic Stone website"
            fill
            sizes="100vw"
          />
          <div className="film-shade" />
          <button
            className="film-play"
            onClick={() => setPlaying(true)}
            aria-label="Play Baltic Stone film"
          >
            <span className="play-circle" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M9 5v14l11-7Z" fill="currentColor" />
              </svg>
            </span>
            <span>Watch the Baltic Stone film</span>
          </button>
          <span className="film-caption">A closer look at Baltic Stone</span>
        </>
      )}
    </div>
  );
}

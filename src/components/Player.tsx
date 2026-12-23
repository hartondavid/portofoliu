"use client";

import { useState } from "react";

type Props = { id: string; nume: string; durata: string; alt: string };

export function Player({ id, nume, durata, alt }: Props) {
  const [pornit, setPornit] = useState(false);

  if (pornit) {
    return (
      <video
        className="player"
        src={`/clipuri/${id}.mp4`}
        poster={`/clipuri/${id}.jpg`}
        aria-label={`Clipul ${nume}`}
        controls
        autoPlay
        playsInline
        onPlay={(e) => {
          document.querySelectorAll("video").forEach((v) => {
            if (v !== e.currentTarget) v.pause();
          });
        }}
      />
    );
  }

  return (
    <button className="player" type="button" onClick={() => setPornit(true)} aria-label={`Pornește clipul ${nume}, ${durata}`}>
      <img src={`/clipuri/${id}.jpg`} alt={alt} width={900} height={1600} loading="lazy" />
      <span className="porneste" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="22" height="22"><path d="M7 4.5v15l12-7.5z" fill="currentColor" /></svg>
        {durata}, cu sunet
      </span>
    </button>
  );
}

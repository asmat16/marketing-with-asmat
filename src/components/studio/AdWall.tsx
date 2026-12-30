"use client";

import Image from "next/image";
import { useState } from "react";
import { creativeWork, ugcVideos, type UgcVideo } from "@/lib/case-studies";

const half = Math.ceil(creativeWork.length / 2);

/** Creator video: the poster until someone points at it or taps it, then the clip. */
function Clip({ video }: { video: UgcVideo }) {
  const [playing, setPlaying] = useState(false);
  return (
    <li className="tile" data-cursor="Play" 
      onPointerEnter={(event) => event.pointerType === "mouse" && setPlaying(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setPlaying(false)}
      onPointerUp={(event) => event.pointerType !== "mouse" && setPlaying((on) => !on)}
    >
      <Image src={video.poster} width={360} height={640} sizes="220px" alt={`${video.title}, ${video.category}`} />
      {playing && <video src={video.src} poster={video.poster} muted loop playsInline autoPlay aria-hidden="true" />}
    </li>
  );
}

function Statics({ from, to }: { from: number; to: number }) {
  return creativeWork.slice(from, to).map((ad) => (
    <li key={ad.src} className="tile">
      <Image src={ad.src} width={ad.width} height={ad.height} sizes="380px" alt={`${ad.brand}: ${ad.title}`} />
    </li>
  ));
}

/** Three moving rows of ads. Each row is written twice so it can loop without a seam. */
export function AdWall() {
  const rows = [
    <Statics key="a" from={0} to={half} />,
    ugcVideos.map((video) => <Clip key={video.src} video={video} />),
    <Statics key="b" from={half} to={creativeWork.length} />,
  ];
  return (
    <div className="wall-rows">
      {rows.map((row, i) => (
        <div key={i} className={`mq${i === 1 ? " rev" : ""}`}>
          <ul className="mq-track">{row}</ul>
          <ul className="mq-track" aria-hidden="true">{row}</ul>
        </div>
      ))}
    </div>
  );
}

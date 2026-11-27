"use client";
import Image from "next/image";
import { useState } from "react";
const scenes = [
  {
    label: "Kitchen stonework",
    image: "/images/kitchen-wide.jpg",
    position: "62% 78%",
    alt: "Baltic Stone kitchen island and splashback at Brighton East",
  },
  {
    label: "Bathroom interiors",
    image: "/images/vanity-wide.jpg",
    position: "24% 56%",
    alt: "Custom vanity and bathroom stonework by Baltic Stone",
  },
  {
    label: "Fireplace details",
    image: "/images/BrightonEast_LR-35.jpg",
    position: "82% 56%",
    alt: "Stone fireplace surround and hearth at Brighton East",
  },
];
export default function HeroGallery() {
  const [selected, setSelected] = useState(0);
  return (
    <>
      <div className="hero-scenes" aria-hidden="true">
        {scenes.map((scene, index) => (
          <Image
            key={scene.image}
            src={scene.image}
            alt=""
            fill
            sizes="100vw"
            priority={index === 0}
            className={`hero-scene ${selected === index ? "is-active" : ""}`}
            style={{ objectPosition: scene.position }}
          />
        ))}
      </div>
      <div className="scene-selector" aria-label="Choose featured stonework">
        {scenes.map((scene, index) => (
          <button
            type="button"
            key={scene.label}
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            <span className="scene-preview">
              <Image src={scene.image} alt="" fill sizes="80px" style={{objectPosition:scene.position}} />
            </span>
            <span>{scene.label}</span>
            <span className="scene-line" aria-hidden="true" />
          </button>
        ))}
      </div>
      <span className="sr-only" role="status">
        {scenes[selected].alt}
      </span>
    </>
  );
}

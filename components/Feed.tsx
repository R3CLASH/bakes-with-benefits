"use client";

import Image from "next/image";
import { useRef } from "react";
import { FEED, INSTAGRAM } from "@/lib/data";

export default function Feed() {
  const ref = useRef<HTMLDivElement>(null);
  const by = (d: number) => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: d * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <>
      <div className="feedhead">
        <p>@bakeswithbenefits.lk</p>
        <div className="feednav">
          <button type="button" aria-label="Previous posts" onClick={() => by(-1)}>
            ‹
          </button>
          <button type="button" aria-label="Next posts" onClick={() => by(1)}>
            ›
          </button>
        </div>
      </div>
      <div
        className="feed"
        ref={ref}
        tabIndex={0}
        aria-label="Instagram posts"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            by(1);
            e.preventDefault();
          }
          if (e.key === "ArrowLeft") {
            by(-1);
            e.preventDefault();
          }
        }}
      >
        {FEED.map((f) => (
          <a key={f.img} href={INSTAGRAM} target="_blank" rel="noopener">
            <Image src={f.img} alt={f.alt} fill sizes="(max-width:560px) 62vw, 280px" />
          </a>
        ))}
      </div>
    </>
  );
}

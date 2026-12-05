"use client";

import { useEffect, useRef, useState } from "react";
import { useCart } from "./CartProvider";
import { Icon } from "./Icons";
import { INSTAGRAM } from "@/lib/data";

const LINKS = [
  { href: "#menu", label: "Menu" },
  { href: "#box", label: "Build a box" },
  { href: "#counter", label: "Shakes & more" },
  { href: "#how", label: "How to order" },
];

export default function Header() {
  const { count, openDrawer, bump } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [bumping, setBumping] = useState(false);
  const mnav = useRef<HTMLDialogElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    const onResize = () => {
      if (window.innerWidth > 860 && mnav.current?.open) mnav.current.close();
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    if (!bump) return;
    setBumping(false);
    const r = requestAnimationFrame(() => setBumping(true));
    return () => cancelAnimationFrame(r);
  }, [bump]);

  const go = (e: React.MouseEvent, href?: string) => {
    mnav.current?.close();
    if (!href) {
      menuBtn.current?.focus();
      return;
    }
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelector(href)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      <header className={`hdr${scrolled ? " scrolled" : ""}`}>
        <div className="wrap">
          <a className="brand" href="#top" aria-label="Bakes with Benefits home">
            <Icon id="flower" />
            <span>
              Bakes with
              <br />
              Benefits
            </span>
          </a>
          <nav className="nav" aria-label="Main">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
          <button
            ref={menuBtn}
            className="menubtn"
            type="button"
            aria-label="Open menu"
            aria-controls="mnav"
            onClick={() => mnav.current?.showModal()}
          >
            <Icon id="menu" />
          </button>
          <button
            className={`cartbtn${bumping && count ? " bump" : ""}`}
            type="button"
            aria-label={`Open your order, ${count} item${count === 1 ? "" : "s"}`}
            onClick={openDrawer}
            onAnimationEnd={() => setBumping(false)}
          >
            <Icon id="bag" />
            <span className="lbl">Your order</span>
            <b>{count}</b>
          </button>
        </div>
      </header>

      <dialog className="mnav" id="mnav" ref={mnav} aria-label="Menu">
        <div className="mnav-in">
          <div className="mnav-top">
            <a className="brand" href="#top" onClick={(e) => go(e, "#top")}>
              <Icon id="flower" />
              <span>
                Bakes with
                <br />
                Benefits
              </span>
            </a>
            <button className="icon" type="button" aria-label="Close menu" onClick={(e) => go(e)}>
              <Icon id="x" />
            </button>
          </div>
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={(e) => go(e, l.href)}>
                  <Icon id="flower" />
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mfoot">
            <p>Filled cupcakes, baked in Colombo. Orders by Instagram DM.</p>
            <a className="btn btn-c" href={INSTAGRAM} target="_blank" rel="noopener">
              <Icon id="ig" />
              @bakeswithbenefits.lk
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}

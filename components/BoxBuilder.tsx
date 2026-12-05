"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { BOX_SIZES, FLAVOURS, fmt } from "@/lib/data";
import { useCart } from "./CartProvider";

type Slot = string | null;
const flavour = (id: string) => FLAVOURS.find((f) => f.id === id)!;

export default function BoxBuilder() {
  const { addBox, toast } = useCart();
  const [sizeIdx, setSizeIdx] = useState(1);
  const size = BOX_SIZES[sizeIdx];
  const [slots, setSlots] = useState<Slot[]>(Array(size.n).fill(null));
  const [msg, setMsg] = useState("");
  const [ready, setReady] = useState(false);

  const filled = slots.filter(Boolean).length;
  const full = filled === size.n;
  const wasFull = useRef(full);

  useEffect(() => {
    if (full && !wasFull.current) setReady(true);
    wasFull.current = full;
    setMsg(full ? "Box is full. Add it to your order." : filled ? `Add ${size.n - filled} more to close the box.` : "");
  }, [full, filled, size.n]);

  const changeSize = (i: number) => {
    const n = BOX_SIZES[i].n;
    const keep = slots.filter(Boolean).slice(0, n) as string[];
    setSizeIdx(i);
    setSlots([...keep, ...Array(n - keep.length).fill(null)]);
  };

  const pick = (id: string) => {
    setSlots((prev) => {
      const i = prev.indexOf(null);
      if (i < 0) {
        setMsg("Your box is full. Tap a cupcake in the box to swap it.");
        return prev;
      }
      const next = [...prev];
      next[i] = id;
      return next;
    });
  };

  const removeAt = (i: number) =>
    setSlots((prev) => {
      const rest = prev.filter((_, j) => j !== i).filter(Boolean) as string[];
      return [...rest, ...Array(prev.length - rest.length).fill(null)];
    });

  const surprise = () =>
    setSlots((prev) => prev.map((s) => s || FLAVOURS[Math.floor(Math.random() * FLAVOURS.length)].id));

  const add = () => {
    addBox(size.n, size.price, slots as string[]);
    setSlots(Array(size.n).fill(null));
    toast(`Box of ${size.n} added to your order`);
  };

  return (
    <section className="boxsec on-rasp" id="box" aria-labelledby="box-h">
      <div className="wrap bx">
        <div className="bx-l">
          <div className="bx-head">
            <h2 id="box-h">Build your own box.</h2>
            <p className="intro">
              Choose a size, then tap flavours to drop them in. Mix as many as you like. Tap a cupcake in the box to take it
              back out.
            </p>
          </div>
          <div className="bx-sizes">
            <span className="lbl2" id="size-l">
              Box size
            </span>
            <div className="sizes" role="radiogroup" aria-labelledby="size-l">
              {BOX_SIZES.map((s, i) => (
                <label key={s.n}>
                  <input type="radio" name="size" value={i} checked={i === sizeIdx} onChange={() => changeSize(i)} />
                  <span>
                    <b>{s.n}</b>
                    <small>{fmt(s.price)}</small>
                  </span>
                </label>
              ))}
            </div>
          </div>
          <div className="bx-picks">
            <span className="lbl2">Add flavours</span>
            <div className="picks picks-x">
              {FLAVOURS.map((f) => {
                const n = slots.filter((s) => s === f.id).length;
                return (
                  <button key={f.id} className="pick" type="button" aria-disabled={full} onClick={() => pick(f.id)}>
                    <Image src={f.img} alt="" width={58} height={58} sizes="58px" />
                    <span>{f.name}</span>
                    <b className={n ? "on" : undefined}>{n}</b>
                  </button>
                );
              })}
            </div>
            <p className="swipe">Swipe for more flavours</p>
            <div className="tools">
              <button className="ghost" type="button" onClick={surprise}>
                Fill the rest for me
              </button>
              <button className="ghost" type="button" onClick={() => setSlots(Array(size.n).fill(null))}>
                Empty the box
              </button>
            </div>
          </div>
        </div>

        <div className="bx-r">
          <div className="boxwrap">
            <div className="box">
              <div className="lid">
                <span className="script">Bakes with Benefits</span>
                <small>
                  {filled} of {size.n}
                </small>
              </div>
              <div className="tray" aria-label="Your box" style={{ gridTemplateColumns: `repeat(${size.cols},minmax(0,1fr))` }}>
                {slots.map((id, i) =>
                  id ? (
                    <button
                      key={i + id}
                      className="slot filled"
                      type="button"
                      aria-label={`${flavour(id).name}, slot ${i + 1}. Remove`}
                      onClick={() => removeAt(i)}
                    >
                      <Image src={flavour(id).img} alt="" fill sizes="120px" />
                      <span className="rmx" aria-hidden="true">
                        ×
                      </span>
                    </button>
                  ) : (
                    <div key={"e" + i} className="slot" role="img" aria-label={`Empty slot ${i + 1}`} />
                  )
                )}
              </div>
            </div>
          </div>
          <p className="boxmsg" aria-live="polite">
            {msg}
          </p>
          <div className={`boxfoot${ready ? " ready" : ""}`} onAnimationEnd={() => setReady(false)}>
            <div className="tot">
              <span>Box of {size.n}</span>
              <span className="cnt">
                {" "}
                · {filled} of {size.n}
              </span>
              <b>{fmt(size.price)}</b>
            </div>
            <button className="btn btn-c" type="button" disabled={!full} onClick={add}>
              Add box<span className="long"> to order</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

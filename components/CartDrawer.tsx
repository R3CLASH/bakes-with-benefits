"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { FLAVOURS, INSTAGRAM_DM, WHATSAPP, fmt, productById } from "@/lib/data";
import { useCart, type BoxLine, type Line } from "./CartProvider";
import { Icon } from "./Icons";

type Form = { name: string; phone: string; mode: "Pickup" | "Delivery"; address: string; date: string; note: string };
const EMPTY: Form = { name: "", phone: "", mode: "Pickup", address: "", date: "", note: "" };
type Field = "name" | "phone" | "address" | "date";

const boxDesc = (c: BoxLine) =>
  Object.entries(c.items)
    .map(([id, n]) => `${n} × ${FLAVOURS.find((f) => f.id === id)?.name ?? id}`)
    .join(", ");

function tomorrow() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export default function CartDrawer() {
  const { cart, count, total, setQty, qtyOf, removeLine, drawerOpen, openDrawer, closeDrawer, toast } = useCart();
  const drawer = useRef<HTMLDialogElement>(null);
  const done = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [view, setView] = useState<"cart" | "form">("cart");
  const [form, setForm] = useState<Form>(EMPTY);
  const [bad, setBad] = useState<Partial<Record<Field, boolean>>>({});
  const [orderText, setOrderText] = useState("");
  const minDate = useMemo(tomorrow, []);
  const fieldRefs = useRef<Partial<Record<Field, HTMLInputElement | HTMLTextAreaElement | null>>>({});

  // Keep form between visits in this tab.
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("bwb-form");
      if (raw) setForm({ ...EMPTY, ...JSON.parse(raw) });
    } catch {}
  }, []);
  useEffect(() => {
    try {
      sessionStorage.setItem("bwb-form", JSON.stringify(form));
    } catch {}
  }, [form]);

  // Sync the <dialog> with state.
  useEffect(() => {
    const d = drawer.current;
    if (!d) return;
    if (drawerOpen && !d.open) {
      opener.current = document.activeElement as HTMLElement;
      setView("cart");
      d.showModal();
    } else if (!drawerOpen && d.open) d.close();
  }, [drawerOpen]);

  useEffect(() => {
    document.body.classList.toggle("has-bar", count > 0);
  }, [count]);

  const rules: Record<Field, (v: string) => boolean> = {
    name: (v) => v.trim().length > 1,
    phone: (v) => v.replace(/\D/g, "").length >= 9,
    address: (v) => form.mode !== "Delivery" || v.trim().length > 4,
    date: (v) => !!v && v >= minDate,
  };
  const check = (f: Field, v = form[f]) => {
    const ok = rules[f](v);
    setBad((b) => ({ ...b, [f]: !ok }));
    return ok;
  };
  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    if ((k as Field) in rules && bad[k as Field]) check(k as Field, v as string);
  };

  const buildText = () => {
    const L = ["Hi Bakes with Benefits! I'd like to place an order:", ""];
    cart.forEach((c: Line) => {
      if (c.type === "box") L.push(`• Box of ${c.size} (${boxDesc(c)}) — ${fmt(c.price)}`);
      else L.push(`• ${c.qty} × ${productById(c.id)?.name} — ${fmt(c.price * c.qty)}`);
    });
    L.push("", `Subtotal: ${fmt(total)}`, "", `Name: ${form.name.trim()}`, `Phone: ${form.phone.trim()}`);
    L.push(form.mode === "Delivery" ? `Delivery: ${form.address.trim()}` : "Pickup");
    L.push(`Date: ${form.date}`);
    if (form.note.trim()) L.push(`Note: ${form.note.trim()}`);
    return L.join("\n");
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const fields: Field[] = ["name", "phone", "address", "date"];
    const failed = fields.filter((f) => !check(f));
    if (failed.length) {
      fieldRefs.current[failed[0]]?.focus();
      return;
    }
    setOrderText(buildText());
    closeDrawer();
    requestAnimationFrame(() => done.current?.showModal());
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(orderText);
      toast("Order copied. Paste it in our DMs.");
    } catch {
      const pre = document.getElementById("orderText");
      if (pre) {
        const r = document.createRange();
        r.selectNodeContents(pre);
        const s = window.getSelection();
        s?.removeAllRanges();
        s?.addRange(r);
      }
      toast("Text selected. Copy it with your keyboard.");
    }
  };

  const err = (f: Field, text: string) => (
    <div className="err" id={`${f}-e`}>
      {text}
    </div>
  );

  return (
    <>
      <dialog
        className="drawer"
        ref={drawer}
        aria-labelledby="dr-title"
        onClose={() => {
          closeDrawer();
          opener.current?.focus?.();
        }}
        onClick={(e) => {
          if (e.target === drawer.current) closeDrawer();
        }}
      >
        <div className="dr">
          <div className="dr-h">
            <h2 id="dr-title">{view === "form" && cart.length ? "Your details" : "Your order"}</h2>
            <button className="icon" type="button" aria-label="Close" onClick={closeDrawer}>
              <Icon id="x" />
            </button>
          </div>

          {!cart.length ? (
            <div className="dr-b">
              <div className="empty">
                <Icon id="flower" />
                <h3 className="serif" style={{ fontSize: 28, color: "var(--cocoa)" }}>
                  Nothing in here yet.
                </h3>
                <p>Start with a single cupcake or build a box.</p>
                <a className="btn btn-p" href="#menu" onClick={closeDrawer}>
                  Browse the menu
                </a>
              </div>
            </div>
          ) : view === "cart" ? (
            <>
              <div className="dr-b">
                {cart.map((c) => {
                  if (c.type === "box") {
                    const first = FLAVOURS.find((f) => f.id === Object.keys(c.items)[0]);
                    return (
                      <div className="line" key={c.key}>
                        {first && <Image src={first.img} alt="" width={64} height={64} />}
                        <div>
                          <h3>Box of {c.size}</h3>
                          <small>{boxDesc(c)}</small>
                          <button className="rm" type="button" onClick={() => removeLine(c.key)}>
                            Remove
                          </button>
                        </div>
                        <div className="r">
                          <span className="price">{fmt(c.price)}</span>
                        </div>
                      </div>
                    );
                  }
                  const p = productById(c.id)!;
                  return (
                    <div className="line" key={c.key}>
                      {p.img ? (
                        <Image src={p.img} alt="" width={64} height={64} />
                      ) : (
                        <div className="ph-none">
                          <Icon id="flower" />
                        </div>
                      )}
                      <div>
                        <h3>{p.name}</h3>
                        <small>{fmt(c.price)} each</small>
                      </div>
                      <div className="r">
                        <span className="price">{fmt(c.price * c.qty)}</span>
                        <div className="step sm" role="group" aria-label={`${p.name} quantity`}>
                          <button type="button" aria-label="Remove one" onClick={() => setQty(c.id, qtyOf(c.id) - 1)}>
                            −
                          </button>
                          <output>{c.qty}</output>
                          <button type="button" aria-label="Add one" onClick={() => setQty(c.id, qtyOf(c.id) + 1)}>
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="dr-f">
                <div className="sum">
                  <span>Subtotal</span>
                  <b>{fmt(total)}</b>
                </div>
                <p className="sumnote">Delivery fee, if any, is confirmed when we reply.</p>
                <button className="btn btn-p w100" type="button" onClick={() => setView("form")}>
                  Continue to details
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="dr-b">
                <form id="ck" noValidate onSubmit={submit} style={{ paddingTop: 14 }}>
                  <div className={`f${bad.name ? " bad" : ""}`}>
                    <label htmlFor="fn">Your name</label>
                    <input
                      id="fn"
                      ref={(el) => {
                        fieldRefs.current.name = el;
                      }}
                      autoComplete="name"
                      required
                      aria-invalid={!!bad.name}
                      aria-describedby="name-e"
                      value={form.name}
                      onChange={(e) => set("name", e.target.value)}
                      onBlur={() => form.name && check("name")}
                    />
                    {err("name", "Add your name so we know who the treats are for.")}
                  </div>
                  <div className={`f${bad.phone ? " bad" : ""}`}>
                    <label htmlFor="fp">Phone number</label>
                    <input
                      id="fp"
                      ref={(el) => {
                        fieldRefs.current.phone = el;
                      }}
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      aria-invalid={!!bad.phone}
                      aria-describedby="fp-h phone-e"
                      value={form.phone}
                      onChange={(e) => set("phone", e.target.value)}
                      onBlur={() => form.phone && check("phone")}
                    />
                    <div className="hint" id="fp-h">
                      We only use this to coordinate your order.
                    </div>
                    {err("phone", "Add a phone number with at least 9 digits.")}
                  </div>
                  <fieldset>
                    <legend>Pickup or delivery</legend>
                    <div className="seg">
                      {(["Pickup", "Delivery"] as const).map((m) => (
                        <label key={m}>
                          <input type="radio" name="mode" value={m} checked={form.mode === m} onChange={() => set("mode", m)} />
                          <span>{m}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  {form.mode === "Delivery" && (
                    <div className={`f${bad.address ? " bad" : ""}`}>
                      <label htmlFor="fa">Delivery address</label>
                      <textarea
                        id="fa"
                        ref={(el) => {
                          fieldRefs.current.address = el;
                        }}
                        autoComplete="street-address"
                        aria-invalid={!!bad.address}
                        aria-describedby="address-e"
                        value={form.address}
                        onChange={(e) => set("address", e.target.value)}
                        onBlur={() => form.address && check("address")}
                      />
                      {err("address", "Add the address in Colombo we should deliver to.")}
                    </div>
                  )}
                  <div className={`f${bad.date ? " bad" : ""}`}>
                    <label htmlFor="fd">Date you need it</label>
                    <input
                      id="fd"
                      ref={(el) => {
                        fieldRefs.current.date = el;
                      }}
                      type="date"
                      min={minDate}
                      required
                      aria-invalid={!!bad.date}
                      aria-describedby="date-e"
                      value={form.date}
                      onChange={(e) => set("date", e.target.value)}
                      onBlur={() => form.date && check("date")}
                    />
                    {err("date", "Pick a date from tomorrow onwards.")}
                  </div>
                  <div className="f">
                    <label htmlFor="fnote">Note or gift message (optional)</label>
                    <textarea id="fnote" value={form.note} onChange={(e) => set("note", e.target.value)} />
                  </div>
                </form>
              </div>
              <div className="dr-f">
                <div className="sum">
                  <span>Subtotal</span>
                  <b>{fmt(total)}</b>
                </div>
                <button className="btn btn-p w100" type="submit" form="ck">
                  Review and send order
                </button>
                <button className="back" type="button" onClick={() => setView("cart")}>
                  Back to your order
                </button>
              </div>
            </>
          )}
        </div>
      </dialog>

      <dialog
        className="done"
        ref={done}
        aria-labelledby="done-h"
        onClick={(e) => {
          if (e.target === done.current) done.current?.close();
        }}
      >
        <div className="dr">
          <div className="dr-h">
            <h2 id="done-h">Almost there.</h2>
            <button className="icon" type="button" aria-label="Close" onClick={() => done.current?.close()}>
              <Icon id="x" />
            </button>
          </div>
          <div className="dr-b">
            <p style={{ margin: "12px 0 0", color: "var(--muted)" }}>
              Send this to us on Instagram and we&apos;ll confirm your total, delivery fee and payment details. Copy it first,
              then paste it into the chat.
            </p>
            <pre id="orderText">{orderText}</pre>
          </div>
          <div className="dr-f acts">
            <button className="btn btn-p" type="button" onClick={copy}>
              Copy order
            </button>
            <a className="btn btn-o" href={INSTAGRAM_DM} target="_blank" rel="noopener">
              Open Instagram DM
            </a>
            {WHATSAPP && (
              <a
                className="btn btn-o"
                href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(orderText)}`}
                target="_blank"
                rel="noopener"
              >
                Send on WhatsApp
              </a>
            )}
          </div>
        </div>
      </dialog>

      <div className={`mbar${count ? " show" : ""}`}>
        <button type="button" onClick={openDrawer}>
          <span>View order ({count})</span>
          <span className="price" style={{ color: "inherit" }}>
            {fmt(total)}
          </span>
        </button>
      </div>
    </>
  );
}

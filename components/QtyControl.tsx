"use client";

import { useCart } from "./CartProvider";
import { productById } from "@/lib/data";

/** "Add to order" button that turns into a − / + stepper once the item is in the order. */
export default function QtyControl({ id }: { id: string }) {
  const { qtyOf, setQty, toast } = useCart();
  const q = qtyOf(id);
  const name = productById(id)?.name ?? "";

  if (!q) {
    return (
      <button
        className="add"
        type="button"
        onClick={() => {
          setQty(id, 1);
          toast(`${name} added`);
        }}
      >
        Add to order
      </button>
    );
  }
  return (
    <div className="step" role="group" aria-label={`${name} quantity`}>
      <button type="button" aria-label="Remove one" onClick={() => setQty(id, q - 1)}>
        −
      </button>
      <output aria-live="polite">{q}</output>
      <button type="button" aria-label="Add one" onClick={() => setQty(id, q + 1)}>
        +
      </button>
    </div>
  );
}

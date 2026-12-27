"use client";

import { useState } from "react";
import { ArrowIcon } from "./illustration";
import { formatPrice, orderUrl, PRICE } from "@/lib/config";

export default function OrderPicker() {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="order-controls">
      <div className="quantity-row">
        <span id="quantity-label">Jumlah botol</span>
        <div className="stepper" role="group" aria-labelledby="quantity-label">
          <button type="button" aria-label="Kurangi jumlah" disabled={quantity <= 1} onClick={() => setQuantity((n) => Math.max(1, n - 1))}>−</button>
          <output aria-live="polite">{quantity}</output>
          <button type="button" aria-label="Tambah jumlah" disabled={quantity >= 999} onClick={() => setQuantity((n) => Math.min(999, n + 1))}>+</button>
        </div>
      </div>
      <div className="total-row" aria-live="polite">
        <span>Total</span>
        <strong>{PRICE === null ? "Harga belum diisi" : formatPrice(PRICE * quantity)}</strong>
      </div>
      <a className="button button-green order-link" href={orderUrl(quantity)} target="_blank" rel="noopener noreferrer">
        Pesan via WhatsApp <ArrowIcon />
      </a>
    </div>
  );
}

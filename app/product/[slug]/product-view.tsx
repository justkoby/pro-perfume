"use client";

import Link from "next/link";
import { useState } from "react";
import { formatPrice, Product, whatsappNumber } from "../../products";

export default function ProductView({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [addedNotice, setAddedNotice] = useState<string | null>(null);

  const buyNow = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hello Pro Perfume 👋🏾\n\nI would like to order:\n• ${product.name} (${product.brand} - ${product.size}) × ${quantity}\n\nPrice: ${formatPrice(product.price * quantity)}\n\nPlease confirm availability and delivery details.`
  )}`;

  const addToBag = () => {
    const cart = JSON.parse(localStorage.getItem("pro-perfume-cart") || "{}");
    cart[product.slug] = (cart[product.slug] || 0) + quantity;
    localStorage.setItem("pro-perfume-cart", JSON.stringify(cart));
    setAddedNotice(`Added ${quantity} × ${product.name} to your bag`);
    setTimeout(() => setAddedNotice(null), 3500);
  };

  return (
    <main className="detail-page">
      <header className="site-header">
        <Link href="/" className="brand"><img src="/logo.png" alt="Pro Perfume" /></Link>
        <Link href="/#shop" className="back-link">← Back to shop</Link>
        <Link href="/#shop" className="cart-button"><span>Shop</span><b>↗</b></Link>
      </header>

      {addedNotice && (
        <div className="toast-notice">
          <span>✦</span> {addedNotice}
          <Link href="/#shop">View Shop / Bag</Link>
        </div>
      )}

      <div className="detail-wrap">
        <section className="detail-visual">
          {product.badge && <span className="badge">{product.badge}</span>}
          <div className="sprite" style={{ backgroundPosition: product.position }} />
          <p>Product image for demonstration</p>
        </section>
        <section className="detail-copy">
          <p className="eyebrow">{product.brand} · {product.family} · {product.size}</p>
          <h1>{product.name}</h1>
          <p className="detail-subtitle">{product.subtitle}</p>
          <strong className="detail-price">{formatPrice(product.price)}</strong>
          <p className="detail-description">{product.description}</p>
          <div className="notes">
            <p>Fragrance notes</p>
            <div>{product.notes.map((note) => <span key={note}>{note}</span>)}</div>
          </div>
          <div className="order-row">
            <div className="quantity large"><button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button><span>{quantity}</span><button onClick={() => setQuantity(quantity + 1)}>+</button></div>
            <button className="secondary-button" onClick={addToBag}>Add to bag</button>
          </div>
          <a className="whatsapp-button" href={buyNow} target="_blank" rel="noreferrer">Order now on WhatsApp <span>↗</span></a>
          <div className="delivery-note"><span>✦</span><p><strong>Simple, personal ordering</strong><br />We’ll confirm availability, payment and delivery with you on WhatsApp.</p></div>
        </section>
      </div>
    </main>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { formatPrice, products, whatsappNumber } from "./products";

type Cart = Record<string, number>;

const readCart = (): Cart => {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem("pro-perfume-cart") || "{}");
  } catch {
    return {};
  }
};

export default function Storefront() {
  const [cart, setCart] = useState<Cart>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [addedNotice, setAddedNotice] = useState<string | null>(null);

  useEffect(() => setCart(readCart()), []);
  useEffect(() => {
    if (Object.keys(cart).length) {
      localStorage.setItem("pro-perfume-cart", JSON.stringify(cart));
    }
  }, [cart]);

  const categories = ["All", "Floral", "Fresh", "Gourmand", "Woody"];
  const shown =
    filter === "All" ? products : products.filter((p) => p.family === filter);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = Object.entries(cart).reduce((sum, [slug, qty]) => {
    const product = products.find((p) => p.slug === slug);
    return sum + (product?.price || 0) * qty;
  }, 0);

  const orderUrl = useMemo(() => {
    const lines = Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([slug, qty]) => {
        const product = products.find((p) => p.slug === slug);
        return product ? `• ${product.name} (${product.brand} - ${product.size}) × ${qty}` : "";
      })
      .filter(Boolean)
      .join("\n");
    const message = `Hello Pro Perfume 👋🏾\n\nI would like to order:\n${lines}\n\nEstimated total: ${formatPrice(total)}\n\nPlease confirm availability and delivery details.`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  }, [cart, total]);

  const add = (slug: string) => {
    setCart((current) => ({ ...current, [slug]: (current[slug] || 0) + 1 }));
    const prod = products.find((p) => p.slug === slug);
    if (prod) {
      setAddedNotice(`${prod.name} added to your bag`);
      setTimeout(() => {
        setAddedNotice((prev) => (prev === `${prod.name} added to your bag` ? null : prev));
      }, 3000);
    }
  };

  const change = (slug: string, amount: number) => {
    setCart((current) => {
      const next = Math.max(0, (current[slug] || 0) + amount);
      const updated = { ...current, [slug]: next };
      if (!next) delete updated[slug];
      localStorage.setItem("pro-perfume-cart", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <main>
      <div className="announcement">Free Accra delivery on orders over GH₵500</div>
      <header className="site-header">
        <Link href="/" className="brand" aria-label="Pro Perfume home">
          <img src="/logo.png" alt="Pro Perfume" />
        </Link>
        <nav aria-label="Main navigation">
          <a href="#shop">Shop</a>
          <a href="#about">Our story</a>
        </nav>
        <button className="cart-button" onClick={() => setCartOpen(true)} aria-label={`Open cart with ${count} items`}>
          <span>Bag</span>
          <b>{count}</b>
        </button>
      </header>

      {/* Toast Notification when adding item */}
      {addedNotice && (
        <div className="toast-notice">
          <span>✦</span> {addedNotice}
          <button onClick={() => setCartOpen(true)}>View Bag</button>
        </div>
      )}

      <section className="hero">
        <img src="/hero-landscape.png" alt="Pro Perfume fragrance collection" />
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="eyebrow">Your signature starts here</p>
          <h1>Wear the mood.<br />Own the moment.</h1>
          <p>Distinctive Arabian & Niche scents selected to make every entrance memorable.</p>
          <a className="primary-button" href="#shop">Discover your scent <span>↘</span></a>
        </div>
        <div className="hero-note">Curated in Ghana <span>✦</span> Made for you</div>
      </section>

      <section className="intro" id="shop">
        <div>
          <p className="eyebrow">The fragrance edit</p>
          <h2>Find the one that feels like you.</h2>
        </div>
        <p>From rich gourmands and fresh florals to deep, hypnotic oud, explore premium scents curated for you.</p>
      </section>

      <div className="filters" aria-label="Filter products">
        {categories.map((category) => (
          <button
            key={category}
            className={filter === category ? "active" : ""}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <section className="product-grid">
        {shown.map((product) => (
          <article className="product-card" key={product.slug}>
            <Link href={`/product/${product.slug}`} className="product-image" aria-label={`View ${product.name}`}>
              {product.badge && <span className="badge">{product.badge}</span>}
              <img src={product.image} alt={product.name} className="product-img-element" />
              <span className="view-product">View scent ↗</span>
            </Link>
            <div className="product-info">
              <Link href={`/product/${product.slug}`}>
                <p>{product.brand} · {product.family} · {product.size}</p>
                <h3>{product.name}</h3>
              </Link>
              <div>
                <strong>{formatPrice(product.price)}</strong>
                <button onClick={() => add(product.slug)} aria-label={`Add ${product.name} to bag`} title="Add to bag">+</button>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="story" id="about">
        <div className="story-mark">PP</div>
        <div>
          <p className="eyebrow">Scent, made personal</p>
          <h2>More than perfume.<br />It’s how they remember you.</h2>
          <p>Pro Perfume brings you carefully selected authentic fragrances for every mood, memory and milestone. Tell us what you love and we’ll help you find your match.</p>
          <a href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello Pro Perfume 👋🏾 I need help choosing a fragrance.")}`} target="_blank" rel="noreferrer">
            Let us help you choose →
          </a>
        </div>
      </section>

      <section className="assurance">
        <div><span>01</span><h3>Easy ordering</h3><p>Choose your scent and complete your order directly on WhatsApp.</p></div>
        <div><span>02</span><h3>Personal support</h3><p>Get recommendations from a real fragrance lover.</p></div>
        <div><span>03</span><h3>Delivery in Ghana</h3><p>Quick, convenient delivery arranged directly with you.</p></div>
      </section>

      <footer>
        <img src="/logo.png" alt="Pro Perfume" />
        <p>Smell unforgettable.</p>
        <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer">WhatsApp us</a>
        <small>© 2026 Pro Perfume. All rights reserved.</small>
      </footer>

      {cartOpen && <button className="drawer-backdrop" onClick={() => setCartOpen(false)} aria-label="Close cart" />}
      <aside className={`cart-drawer ${cartOpen ? "open" : ""}`} aria-hidden={!cartOpen}>
        <div className="drawer-head">
          <div><p className="eyebrow">Your selection</p><h2>Shopping bag <span>({count})</span></h2></div>
          <button onClick={() => setCartOpen(false)} aria-label="Close cart">×</button>
        </div>
        <div className="cart-lines">
          {!count && <div className="empty-cart"><span>◇</span><h3>Your bag is waiting</h3><p>Find a scent you love and add it here.</p><button onClick={() => setCartOpen(false)}>Explore scents</button></div>}
          {Object.entries(cart).map(([slug, qty]) => {
            const product = products.find((p) => p.slug === slug);
            if (!product) return null;
            return (
              <div className="cart-line" key={slug}>
                <div className="mini-product"><img src={product.image} alt={product.name} className="product-img-element" /></div>
                <div><p>{product.brand} · {product.size}</p><h3>{product.name}</h3><strong>{formatPrice(product.price)}</strong><div className="quantity"><button onClick={() => change(slug, -1)}>−</button><span>{qty}</span><button onClick={() => change(slug, 1)}>+</button></div></div>
              </div>
            );
          })}
        </div>
        {!!count && <div className="cart-summary"><div><span>Estimated total</span><strong>{formatPrice(total)}</strong></div><p>Delivery fee will be confirmed on WhatsApp.</p><a href={orderUrl} target="_blank" rel="noreferrer">Order on WhatsApp <span>↗</span></a></div>}
      </aside>
      <button className="mobile-bag" onClick={() => setCartOpen(true)} aria-label="Open shopping bag"><span>Bag</span><b>{count}</b></button>
    </main>
  );
}

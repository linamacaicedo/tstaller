import { useState } from "react";
import type { Producto } from "../types";

const price = (n: number) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "USD" }).format(n);

export default function ProductCard({
  product,
  isAdded,
  onToggle,
}: {
  product: Producto;
  isAdded: boolean;
  onToggle: (id: number) => void;
}) {
  const [showReviews, setShowReviews] = useState(false);

  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid #e5e7eb",
        borderRadius: 12,
        padding: 12,
        display: "flex",
        flexDirection: "column",
        gap: 8,
        boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
      }}
    >
      <img
        src={product.imagen}
        alt={product.nombre}
        style={{ width: "100%", height: 160, objectFit: "cover", borderRadius: 10 }}
      />

      <h3 style={{ margin: 0, color: "#111827" }}>{product.nombre}</h3>
      <p style={{ margin: "4px 0", color: "#374151" }}>{product.descripcion}</p>
      <strong style={{ fontSize: 18, color: "#111827" }}>{price(product.precio)}</strong>

      <div style={{ display: "flex", gap: 8 }}>
        <button
          onClick={() => onToggle(product.id)}
          style={{
            flex: 1,
            padding: "8px 10px",
            borderRadius: 8,
            border: "none",
            background: isAdded ? "#ef4444" : "#2563eb",
            color: "#fff",
            cursor: "pointer",
            fontWeight: 600,
          }}
          aria-pressed={isAdded}
        >
          {isAdded ? "Quitar ❌" : "Agregar al Carrito"}
        </button>

        <button
          onClick={() => setShowReviews((v) => !v)}
          style={{
            padding: "8px 10px",
            borderRadius: 8,
            border: "1px solid #ccc",
            background: "#fff",
            cursor: "pointer",
            fontWeight: 600,
          }}
          aria-expanded={showReviews}
          aria-controls={`reviews-${product.id}`}
        >
          {showReviews ? "Ocultar Reseñas" : "Ver Reseñas"}
        </button>
      </div>

      {showReviews && (
        <div
          id={`reviews-${product.id}`}
          style={{ background: "#f9fafb", borderRadius: 8, padding: 10, marginTop: 4 }}
        >
          {product.reseñas.length === 0 ? (
            <p style={{ margin: 0, color: "#111827" }}>Este producto aún no tiene reseñas.</p>
          ) : (
            product.reseñas.map((r, i) => (
              <div key={i} style={{ borderBottom: "1px solid #e5e7eb", padding: "6px 0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 600, color: "#111827" }}>
                  <span>{r.usuario}</span>
                  <time dateTime={r.fecha}>
                    {new Date(r.fecha).toLocaleDateString("es-CO", {
                      year: "numeric",
                      month: "short",
                      day: "2-digit",
                    })}
                  </time>
                </div>
                <p style={{ margin: "4px 0", color: "#111827" }}>{r.texto}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}


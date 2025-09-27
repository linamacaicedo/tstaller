import { useMemo, useState } from "react";
import "./App.css";

type Resena = {
  usuario: string;
  texto: string;
  fecha: string;
};

type Producto = {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
  reseñas: Resena[];
};

const PRODUCTS: Producto[] = [
  { id: 1, nombre: "Auriculares Bluetooth", descripcion: "Auriculares inalámbricos con cancelación de ruido.", precio: 75.99, imagen: "https://picsum.photos/200/200?random=1", reseñas: [{ usuario: "Ana Ruiz", texto: "¡Excelente calidad de sonido!", fecha: "2025-09-01" }] },
  { id: 2, nombre: "Reloj Inteligente", descripcion: "Reloj con monitor de actividad física y notificaciones.", precio: 120.0, imagen: "https://picsum.photos/200/200?random=2", reseñas: [{ usuario: "Carlos Pérez", texto: "Me encanta, super útil para el día a día.", fecha: "2025-09-02" }, { usuario: "Sofía Gómez", texto: "Muy elegante y funcional.", fecha: "2025-09-03" }] },
  { id: 3, nombre: "Webcam HD", descripcion: "Cámara web de alta definición para videollamadas.", precio: 45.5, imagen: "https://picsum.photos/200/200?random=3", reseñas: [] },
  { id: 4, nombre: "Mouse Gamer", descripcion: "Mouse ergonómico con iluminación LED RGB.", precio: 55.0, imagen: "https://picsum.photos/200/200?random=4", reseñas: [{ usuario: "Juan Cárdenas", texto: "Preciso y cómodo para jugar por horas.", fecha: "2025-09-04" }] },
  { id: 5, nombre: "Teclado Mecánico", descripcion: "Teclado con switches de alta respuesta para gaming.", precio: 99.99, imagen: "https://picsum.photos/200/200?random=5", reseñas: [] },
  { id: 6, nombre: "Micrófono USB", descripcion: "Micrófono profesional para streaming y grabación.", precio: 85.0, imagen: "https://picsum.photos/200/200?random=6", reseñas: [{ usuario: "Luisa Botero", texto: "Excelente calidad de sonido, lo recomiendo.", fecha: "2025-09-05" }, { usuario: "Pablo Dávila", texto: "Fácil de configurar y funciona de maravilla.", fecha: "2025-09-06" }] },
  { id: 7, nombre: "Monitor 4K", descripcion: "Monitor de 27 pulgadas con resolución Ultra HD.", precio: 350.0, imagen: "https://picsum.photos/200/200?random=7", reseñas: [] },
  { id: 8, nombre: "Impresora Multifuncional", descripcion: "Imprime, escanea y copia con tecnología inalámbrica.", precio: 150.0, imagen: "https://picsum.photos/200/200?random=8", reseñas: [{ usuario: "Laura Pineda", texto: "Muy rápida y los cartuchos son económicos.", fecha: "2025-09-07" }] },
  { id: 9, nombre: "Disco Duro Externo 1TB", descripcion: "Almacenamiento portátil de alta velocidad.", precio: 60.0, imagen: "https://picsum.photos/200/200?random=9", reseñas: [{ usuario: "Felipe Ospina", texto: "Perfecto para respaldar mis archivos.", fecha: "2025-09-08" }, { usuario: "Marta Giraldo", texto: "Pequeño y con gran capacidad.", fecha: "2025-09-09" }] },
  { id: 10, nombre: "Router Wi-Fi 6", descripcion: "Mejora la velocidad y cobertura de tu red.", precio: 110.0, imagen: "https://picsum.photos/200/200?random=10", reseñas: [] },
  { id: 11, nombre: "Altavoz Inteligente", descripcion: "Asistente de voz para controlar dispositivos del hogar.", precio: 70.0, imagen: "https://picsum.photos/200/200?random=11", reseñas: [{ usuario: "Ricardo Soto", texto: "Muy útil, la calidad de sonido es buena.", fecha: "2025-09-10" }] },
  { id: 12, nombre: "Lámpara de Escritorio LED", descripcion: "Luz ajustable con diferentes intensidades.", precio: 30.5, imagen: "https://picsum.photos/200/200?random=12", reseñas: [{ usuario: "Andrea Morales", texto: "Ideal para estudiar, no cansa la vista.", fecha: "2025-09-11" }] },
  { id: 13, nombre: "Cargador Portátil", descripcion: "Batería externa de 10000 mAh para dispositivos móviles.", precio: 25.0, imagen: "https://picsum.photos/200/200?random=13", reseñas: [] },
  { id: 14, nombre: "Cable HDMI 4K", descripcion: "Cable de alta velocidad para conectar monitores y TV.", precio: 15.0, imagen: "https://picsum.photos/200/200?random=14", reseñas: [{ usuario: "Diego Sánchez", texto: "Excelente, la imagen es muy nítida.", fecha: "2025-09-12" }] },
  { id: 15, nombre: "Tarjeta Gráfica", descripcion: "Tarjeta para gaming de alto rendimiento.", precio: 450.0, imagen: "https://picsum.photos/200/200?random=15", reseñas: [] },
  { id: 16, nombre: "Hub USB-C", descripcion: "Adaptador multi-puertos para laptops modernas.", precio: 40.0, imagen: "https://picsum.photos/200/200?random=16", reseñas: [{ usuario: "Isabel Herrera", texto: "Funciona a la perfección con mi MacBook.", fecha: "2025-09-13" }, { usuario: "Jorge Mesa", texto: "Todos los puertos funcionan bien, lo recomiendo.", fecha: "2025-09-14" }] },
  { id: 17, nombre: "Funda para Laptop", descripcion: "Funda acolchada para proteger laptops de 15 pulgadas.", precio: 20.0, imagen: "https://picsum.photos/200/200?random=17", reseñas: [] },
  { id: 18, nombre: "Silla de Oficina Ergonómica", descripcion: "Silla con soporte lumbar para largas jornadas de trabajo.", precio: 180.0, imagen: "https://picsum.photos/200/200?random=18", reseñas: [{ usuario: "Elena Valdés", texto: "Muy cómoda, mi espalda lo agradece.", fecha: "2025-09-15" }] },
  { id: 19, nombre: "Cámara de Seguridad", descripcion: "Cámara con visión nocturna y detección de movimiento.", precio: 78.0, imagen: "https://picsum.photos/200/200?random=19", reseñas: [] },
  { id: 20, nombre: "Licencia de Software Antivirus", descripcion: "Protege tu computador contra virus y malware.", precio: 49.99, imagen: "https://picsum.photos/200/200?random=20", reseñas: [{ usuario: "Gabriel Torres", texto: "Me siento más seguro navegando por internet.", fecha: "2025-09-16" }] }
];

const price = (n: number) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "USD" }).format(n);

function ProductCard({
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

export default function App() {
  const [addedIds, setAddedIds] = useState<Set<number>>(new Set());
  const [query, setQuery] = useState("");

  const handleToggle = (id: number) => {
    setAddedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) => p.nombre.toLowerCase().includes(q) || p.descripcion.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <main style={{ padding: 20, maxWidth: 1400, margin: "0 auto" }}>
      <header
        style={{
          display: "flex",
          gap: 12,
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <div>
          <h1 style={{ margin: 0 }}>Catálogo de Productos</h1>
          <small>Renderizado desde JSON • Botones con useState • Reseñas colapsables</small>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              padding: "8px 12px",
              background: "#f3f4f6",
              borderRadius: 999,
              fontWeight: 600,
            }}
          >
            Carrito: {addedIds.size}
          </div>
          <input
            type="text"
            placeholder="Buscar…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ padding: "8px 12px", borderRadius: 999, border: "1px solid #ddd", width: 240 }}
          />
        </div>
      </header>

      <section className="catalog-grid">
        {filtered.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            isAdded={addedIds.has(p.id)}
            onToggle={handleToggle}
          />
        ))}
      </section>
    </main>
  );
}

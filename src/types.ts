export type Resena = {
  usuario: string;
  texto: string;
  fecha: string; // YYYY-MM-DD
};

export type Producto = {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
  reseñas: Resena[];
};

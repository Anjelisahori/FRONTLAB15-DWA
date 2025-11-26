export interface Product {
  id: number;
  nombre: string;
  precio: number;
  descripcion?: string;
  imageUrl?: string; // Nuevo
  CategoryId?: number; // Nuevo
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
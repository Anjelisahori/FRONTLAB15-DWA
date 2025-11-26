'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Cookies from 'js-cookie';
import { Product, ApiResponse } from '@/types/product';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch(`${API_URL}/products`)
      .then(res => res.json())
      .then((data: ApiResponse<Product[]>) => {
        if (data.success) setProducts(data.data);
      });
  }, []);

  const deleteProduct = async (id: number) => {
    if(!confirm('¿Borrar producto?')) return;
    const token = Cookies.get('token');
    await fetch(`${API_URL}/products/${id}`, { 
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
    });
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Panel de Administración</h1>
        <Link href="/admin/create" className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium">
          + Crear Nuevo Producto
        </Link>
      </div>

      <div className="bg-white border rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-4 font-medium text-gray-500">Nombre</th>
              <th className="px-6 py-4 font-medium text-gray-500">Precio</th>
              <th className="px-6 py-4 font-medium text-gray-500 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">{product.nombre}</td>
                <td className="px-6 py-4">S/ {product.precio}</td>
                <td className="px-6 py-4 text-right space-x-3">
                  <Link href={`/admin/edit/${product.id}`} className="text-blue-600 hover:text-blue-800 font-medium">
                    Editar
                  </Link>
                  <button onClick={() => deleteProduct(product.id)} className="text-red-600 hover:text-red-800 font-medium">
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Product, ApiResponse } from '@/types/product';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetch(`${API_URL}/products`)
      .then(res => res.json())
      .then((data: ApiResponse<Product[]>) => {
        if (data.success) setProducts(data.data);
      });
  }, []);

  const displayed = filter === 'all' 
    ? products 
    : products.filter(p => p.CategoryId?.toString() === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Catálogo</h1>
        <select className="border p-2 rounded-lg bg-white" onChange={(e) => setFilter(e.target.value)}>
          <option value="all">Todas las categorías</option>
          <option value="1">Tecnología</option>
          <option value="2">Ropa</option>
          <option value="3">Hogar</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {displayed.map((product) => (
          <Link key={product.id} href={`/products/${product.id}`} className="group border rounded-xl overflow-hidden hover:shadow-xl transition-all bg-white">
            <div className="h-48 bg-gray-100 flex items-center justify-center overflow-hidden">
              {product.imageUrl ? (
                <img src={product.imageUrl} alt={product.nombre} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              ) : <span className="text-gray-400">Sin imagen</span>}
            </div>
            <div className="p-4">
              <h2 className="font-semibold text-lg">{product.nombre}</h2>
              <p className="text-gray-600 font-bold">S/ {product.precio}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
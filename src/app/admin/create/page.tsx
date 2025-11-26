'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import Link from 'next/link';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export default function CreateProductPage() {
  const router = useRouter();
  const [form, setForm] = useState({ nombre: '', precio: '', descripcion: '', imageUrl: '', CategoryId: '1' });

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const token = Cookies.get('token');
    
    const res = await fetch(`${API_URL}/products`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}` 
      },
      body: JSON.stringify(form),
    });

    if (res.ok) router.push('/admin');
    else alert('Error al crear');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Crear Nuevo Producto</h1>
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-md space-y-4 border">
        
        <div>
          <label className="block text-sm font-medium mb-1">Nombre</label>
          <input required type="text" className="w-full border p-3 rounded-lg" 
            onChange={e => setForm({...form, nombre: e.target.value})} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Precio (S/)</label>
            <input required type="number" step="0.01" className="w-full border p-3 rounded-lg" 
              onChange={e => setForm({...form, precio: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Categoría</label>
            <select className="w-full border p-3 rounded-lg" 
              onChange={e => setForm({...form, CategoryId: e.target.value})}>
              <option value="1">Tecnología</option>
              <option value="2">Ropa</option>
              <option value="3">Hogar</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">URL de Imagen</label>
          <input type="text" className="w-full border p-3 rounded-lg" placeholder="https://..." 
            onChange={e => setForm({...form, imageUrl: e.target.value})} />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Descripción</label>
          <textarea className="w-full border p-3 rounded-lg" rows={4} 
            onChange={e => setForm({...form, descripcion: e.target.value})} />
        </div>

        <div className="flex gap-3 pt-4">
          <button type="submit" className="flex-1 bg-black text-white py-3 rounded-lg hover:bg-gray-800">Guardar Producto</button>
          <Link href="/admin" className="px-6 py-3 border rounded-lg hover:bg-gray-50 text-gray-700">Cancelar</Link>
        </div>
      </form>
    </div>
  );
}
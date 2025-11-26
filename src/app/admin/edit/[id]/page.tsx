'use client';
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation'; // Importante: useParams para Next 16
import Cookies from 'js-cookie';
import Link from 'next/link';
import { Product, ApiResponse } from '@/types/product';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams(); // Obtener ID de la URL
  const id = params?.id; 

  const [form, setForm] = useState({ nombre: '', precio: '', descripcion: '', imageUrl: '', CategoryId: '1' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetch(`${API_URL}/products/${id}`)
        .then(res => res.json())
        .then((data: ApiResponse<Product>) => {
          if (data.success) {
            const p = data.data;
            setForm({
              nombre: p.nombre,
              precio: p.precio.toString(),
              descripcion: p.descripcion || '',
              imageUrl: p.imageUrl || '',
              CategoryId: p.CategoryId?.toString() || '1'
            });
          }
          setLoading(false);
        });
    }
  }, [id]);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const token = Cookies.get('token');
    
    const res = await fetch(`${API_URL}/products/${id}`, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}` 
      },
      body: JSON.stringify(form),
    });

    if (res.ok) router.push('/admin');
    else alert('Error al actualizar');
  };

  if (loading) return <div className="p-10 text-center">Cargando datos...</div>;

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Editar Producto</h1>
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-md space-y-4 border">
        
        <div>
          <label className="block text-sm font-medium mb-1">Nombre</label>
          <input required type="text" className="w-full border p-3 rounded-lg" 
            value={form.nombre}
            onChange={e => setForm({...form, nombre: e.target.value})} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Precio (S/)</label>
            <input required type="number" step="0.01" className="w-full border p-3 rounded-lg" 
              value={form.precio}
              onChange={e => setForm({...form, precio: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Categoría</label>
            <select className="w-full border p-3 rounded-lg" 
              value={form.CategoryId}
              onChange={e => setForm({...form, CategoryId: e.target.value})}>
              <option value="1">Tecnología</option>
              <option value="2">Ropa</option>
              <option value="3">Hogar</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">URL de Imagen</label>
          <input type="text" className="w-full border p-3 rounded-lg"
            value={form.imageUrl}
            onChange={e => setForm({...form, imageUrl: e.target.value})} />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Descripción</label>
          <textarea className="w-full border p-3 rounded-lg" rows={4} 
            value={form.descripcion}
            onChange={e => setForm({...form, descripcion: e.target.value})} />
        </div>

        <div className="flex gap-3 pt-4">
          <button type="submit" className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">Guardar Cambios</button>
          <Link href="/admin" className="px-6 py-3 border rounded-lg hover:bg-gray-50 text-gray-700">Cancelar</Link>
        </div>
      </form>
    </div>
  );
}
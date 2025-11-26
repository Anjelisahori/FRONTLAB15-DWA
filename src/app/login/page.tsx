'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const router = useRouter();
  const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

  const login = async (e: any) => {
    e.preventDefault();
    const res = await fetch(`${API}/auth/login`, {
      method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(form)
    });
    const data = await res.json();
    if (data.success) {
      Cookies.set('token', data.token);
      Cookies.set('role', data.role);
      router.push(data.role === 'ADMIN' ? '/admin' : '/');
    } else alert('Error de acceso');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={login} className="bg-white p-8 rounded-xl shadow-lg w-96">
        <h1 className="text-2xl font-bold mb-6 text-center">Bienvenido</h1>
        <input className="w-full p-3 border rounded mb-4" type="email" placeholder="Email" onChange={e => setForm({...form, email: e.target.value})} />
        <input className="w-full p-3 border rounded mb-6" type="password" placeholder="Password" onChange={e => setForm({...form, password: e.target.value})} />
        <button className="w-full bg-black text-white p-3 rounded hover:bg-gray-800">Ingresar</button>
      </form>
    </div>
  );
}
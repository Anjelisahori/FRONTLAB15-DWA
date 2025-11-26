import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // 1. Buscamos si tiene el carnet (token) y el rol
  const token = request.cookies.get('token')?.value;
  const role = request.cookies.get('role')?.value;

  // 2. Vemos a dónde quiere ir el usuario
  const path = request.nextUrl.pathname;

  // 3. REGLA: Si quiere entrar a cualquier parte de "/admin"...
  if (path.startsWith('/admin')) {
    
    // ... y NO tiene token O su rol NO es ADMIN
    if (!token || role !== 'ADMIN') {
      // ¡Lo mandamos al login!
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  // 4. Si todo está bien, que pase
  return NextResponse.next();
}

// Esto le dice al guardia qué rutas vigilar
export const config = {
  matcher: ['/admin/:path*'],
};
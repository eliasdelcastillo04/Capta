import { NextResponse, type NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isDashboardRoute = pathname.startsWith('/dashboard');
  const isLoginRoute = pathname.startsWith('/login');

  // Si no es ruta protegida ni login, continuar de inmediato sin overhead
  if (!isDashboardRoute && !isLoginRoute) {
    return NextResponse.next();
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // Si las credenciales no están configuradas en Vercel, permitir navegación demo libre
  const isConfigured =
    Boolean(supabaseUrl) &&
    Boolean(supabaseAnonKey) &&
    !supabaseUrl?.includes('tu-proyecto') &&
    !supabaseUrl?.includes('placeholder') &&
    supabaseUrl?.startsWith('https://');

  if (!isConfigured) {
    return NextResponse.next();
  }

  // Verificación de cookies de sesión de Supabase (sb-*-auth-token) en Edge Runtime
  const allCookies = request.cookies.getAll();
  const hasSupabaseSession = allCookies.some(
    (cookie) =>
      cookie.name.startsWith('sb-') ||
      cookie.name.includes('supabase-auth-token') ||
      cookie.name.includes('auth-token')
  );

  // Redirigir a login si intenta ingresar al dashboard sin sesión activa
  if (isDashboardRoute && !hasSupabaseSession) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = '/login';
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Redirigir al dashboard si ya tiene sesión iniciada e intenta ir a login
  if (isLoginRoute && hasSupabaseSession) {
    const dashboardUrl = request.nextUrl.clone();
    dashboardUrl.pathname = '/dashboard';
    return NextResponse.redirect(dashboardUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, favicon.svg
     * - public static assets (svg, png, jpg, jpeg, gif, webp, txt, ico)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt)$).*)',
  ],
};

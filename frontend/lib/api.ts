const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export interface ApiErrorResponse {
  message?: string;
  code?: string;
  details?: Record<string, unknown>;
}

export class ApiError extends Error {
  public status: number;
  public data?: ApiErrorResponse;

  constructor(message: string, status: number, data?: ApiErrorResponse) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

/**
 * Retrieves a cookie value by name from document.cookie (client-side only).
 */
export function getCookieValue(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const cookies = document.cookie.split('; ');
  for (const cookie of cookies) {
    const [key, ...val] = cookie.split('=');
    if (key === name) {
      return decodeURIComponent(val.join('='));
    }
  }
  return null;
}

/**
 * Typed API fetch wrapper configured with credentials: 'include' and automatic CSRF header injection.
 */
export async function apiFetch<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = endpoint.startsWith('http') ? endpoint : `${API_BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;

  const headers = new Headers(options.headers || {});
  if (!headers.has('Content-Type') && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }

  const method = (options.method || 'GET').toUpperCase();

  // Attach X-CSRF-Token for mutations when running in browser
  if (['POST', 'PUT', 'DELETE', 'PATCH'].includes(method)) {
    const csrfToken = getCookieValue('csrf_token');
    if (csrfToken && !headers.has('X-CSRF-Token')) {
      headers.set('X-CSRF-Token', csrfToken);
    }
  }

  const res = await fetch(url, {
    ...options,
    method,
    headers,
    credentials: 'include',
  });

  if (!res.ok) {
    let errorData: ApiErrorResponse | undefined;
    try {
      errorData = await res.json();
    } catch {
      errorData = { message: res.statusText };
    }

    if (res.status === 401 && typeof window !== 'undefined') {
      const lowerPath = window.location.pathname.toLowerCase();
      // If unauthorized on client side and on an admin route, redirect to login
      if ((lowerPath === '/admin' || lowerPath.startsWith('/admin/')) && !lowerPath.includes('/login')) {
        window.location.href = '/admin/login';
      }
    }

    throw new ApiError(
      errorData?.message || `API request failed with status ${res.status}`,
      res.status,
      errorData
    );
  }

  if (res.status === 204) {
    return {} as T;
  }

  return res.json();
}

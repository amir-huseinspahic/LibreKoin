import i18n from '../config/i18n';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export async function apiFetch(endpoint: string, options: RequestInit = {}) {
  const locale = i18n.global.locale.value;
  const token = localStorage.getItem('auth_token');

  const incomingHeaders =
    options.headers instanceof Headers
      ? Object.fromEntries(options.headers.entries())
      : (options.headers as Record<string, string>) || {};

  const headers: Record<string, string> = {
    'Accept-Language': locale,
    Accept: 'application/json',
    ...incomingHeaders,
  };

  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    window.location.href = '/login';
  }

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Server Error' }));
    throw new Error(error.message || 'Error');
  }

  return response.json();
}

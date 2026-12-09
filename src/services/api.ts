const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '')

/**
 * Centralized API boundary for the frontend service.
 * Point VITE_API_BASE_URL at the intermediate service in a future integration;
 * the browser UI should not call the backend service directly.
 */
export function getApiBaseUrl(): string {
  return API_BASE_URL
}

export function getServiceStatus(): 'configured' | 'demo' {
  return import.meta.env.VITE_API_BASE_URL ? 'configured' : 'demo'
}

export async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`, {
    ...init,
    headers: {
      Accept: 'application/json',
      ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
      ...init?.headers,
    },
  })

  if (!response.ok) {
    throw new Error(`API request failed (${response.status} ${response.statusText})`)
  }

  return response.json() as Promise<T>
}

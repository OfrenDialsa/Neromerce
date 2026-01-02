import { PUBLIC_API_BASE_URL } from '$env/static/public'

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

interface ApiResponse<T> {
  data: T
  message?: string
}

class ApiError extends Error {
  status: number
  payload?: unknown

  constructor(message: string, status: number, payload?: unknown) {
    super(message)
    this.status = status
    this.payload = payload
  }
}

async function request<T>(
  method: HttpMethod,
  url: string,
  body?: unknown,
  options: RequestInit = {}
): Promise<T> {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers
  }

  const res = await fetch(`${PUBLIC_API_BASE_URL}${url}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
    credentials: 'include', // 🔥 penting untuk cookie auth
    ...options
  })

  const result = await res.json().catch(() => null)

  if (!res.ok) {
    throw new ApiError(
      result?.message || 'Request failed',
      res.status,
      result
    )
  }

  return result?.data ?? result
}

export const api = {
  get: <T>(url: string, options?: RequestInit) =>
    request<T>('GET', url, undefined, options),

  post: <T>(url: string, body?: unknown, options?: RequestInit) =>
    request<T>('POST', url, body, options),

  put: <T>(url: string, body?: unknown, options?: RequestInit) =>
    request<T>('PUT', url, body, options),

  patch: <T>(url: string, body?: unknown, options?: RequestInit) =>
    request<T>('PATCH', url, body, options),

  delete: <T>(url: string, options?: RequestInit) =>
    request<T>('DELETE', url, undefined, options)
}

export { ApiError }

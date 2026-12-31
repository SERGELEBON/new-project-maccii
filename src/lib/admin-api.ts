// Admin API Service - Connects dashboard to backend APIs

const API_BASE = '/api/admin'

async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: 'Unknown error' }))
    throw new Error(error.message || `API error: ${res.status}`)
  }
  return res.json()
}

// ==================== NAVIGATION ====================
export const navigationApi = {
  getAll: () => fetchApi<any[]>('/navigation'),
  get: (id: string) => fetchApi(`/navigation/${id}`),
  create: (data: any) => fetchApi('/navigation', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: any) => fetchApi(`/navigation/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string) => fetchApi(`/navigation/${id}`, { method: 'DELETE' }),
}

// ==================== HOME ====================
export const homeApi = {
  getAll: (lang = 'FR') => fetchApi(`/home?lang=${lang}`),
  get: (type: string, id: string) => fetchApi(`/home/${type}/${id}`),
  create: (type: string, data: any, lang = 'FR') => fetchApi('/home', { method: 'POST', body: JSON.stringify({ type, data, language: lang }) }),
  update: (type: string, id: string, data: any) => fetchApi(`/home/${type}/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (type: string, id: string) => fetchApi(`/home/${type}/${id}`, { method: 'DELETE' }),
}

// ==================== ABOUT ====================
export const aboutApi = {
  getAll: (lang = 'FR') => fetchApi(`/about?lang=${lang}`),
  get: (type: string, id: string) => fetchApi(`/about/${type}/${id}`),
  create: (type: string, data: any, lang = 'FR') => fetchApi('/about', { method: 'POST', body: JSON.stringify({ type, data, language: lang }) }),
  update: (type: string, id: string, data: any) => fetchApi(`/about/${type}/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (type: string, id: string) => fetchApi(`/about/${type}/${id}`, { method: 'DELETE' }),
}

// ==================== SERVICES ====================
export const servicesApi = {
  getAll: (lang = 'FR') => fetchApi(`/services?lang=${lang}`),
  get: (id: string) => fetchApi(`/services/${id}`),
  create: (data: any, lang = 'FR') => fetchApi('/services', { method: 'POST', body: JSON.stringify({ ...data, language: lang }) }),
  update: (id: string, data: any) => fetchApi(`/services/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string) => fetchApi(`/services/${id}`, { method: 'DELETE' }),
}

// ==================== TESTIMONIALS ====================
export const testimonialsApi = {
  getAll: (lang = 'FR') => fetchApi(`/testimonials?lang=${lang}`),
}

// ==================== CONTACT ====================
export const contactApi = {
  getAll: (lang = 'FR') => fetchApi(`/contact?lang=${lang}`),
}

// ==================== VOLUNTEER ====================
export const volunteerApi = {
  getAll: (lang = 'FR') => fetchApi(`/volunteer?lang=${lang}`),
}

// ==================== FOOTER ====================
export const footerApi = {
  getAll: (lang = 'FR') => fetchApi(`/footer?lang=${lang}`),
}

// ==================== SETTINGS ====================
export const settingsApi = {
  getAll: (lang = 'FR') => fetchApi(`/settings?lang=${lang}`),
}
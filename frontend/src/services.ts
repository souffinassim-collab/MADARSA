export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const base = import.meta.env.VITE_API_URL || 'http://localhost:4000';
  try {
    const res = await fetch(base + path, { 
      headers: { 'Content-Type': 'application/json' }, 
      ...init 
    });
    
    if (!res.ok) {
      const errorText = await res.text();
      console.error(`Erreur API ${res.status}:`, errorText);
      throw new Error(`Erreur ${res.status}: ${errorText || res.statusText}`);
    }
    
    return res.json();
  } catch (error) {
    if (error instanceof TypeError && error.message.includes('fetch')) {
      console.error('Erreur de connexion au serveur:', error);
      throw new Error('Impossible de se connecter au serveur. Vérifiez que le backend est démarré sur ' + base);
    }
    throw error;
  }
}

export const StudentsAPI = {
  list: () => api('/api/students'),
  get: (id: number) => api(`/api/students/${id}`),
  create: (data: any) => api('/api/students', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: any) => api(`/api/students/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: number) => api(`/api/students/${id}`, { method: 'DELETE' })
};

export const TeachersAPI = {
  list: () => api('/api/teachers'),
  get: (id: number) => api(`/api/teachers/${id}`),
  create: (data: any) => api('/api/teachers', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: any) => api(`/api/teachers/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: number) => api(`/api/teachers/${id}`, { method: 'DELETE' })
};

export const PaymentsAPI = {
  list: () => api('/api/payments'),
  get: (id: number) => api(`/api/payments/${id}`),
  create: (data: any) => api('/api/payments', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: any) => api(`/api/payments/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: number) => api(`/api/payments/${id}`, { method: 'DELETE' })
};

export const AttendanceAPI = {
  list: () => api('/api/attendance'),
  get: (id: number) => api(`/api/attendance/${id}`),
  create: (data: any) => api('/api/attendance', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: any) => api(`/api/attendance/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: number) => api(`/api/attendance/${id}`, { method: 'DELETE' })
};

export const QuranAPI = {
  list: () => api('/api/quran-progress'),
  get: (id: number) => api(`/api/quran-progress/${id}`),
  create: (data: any) => api('/api/quran-progress', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: any) => api(`/api/quran-progress/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: number) => api(`/api/quran-progress/${id}`, { method: 'DELETE' })
};

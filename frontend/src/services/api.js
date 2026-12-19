const API_ORIGIN = import.meta.env.VITE_API_URL
  ? import.meta.env.VITE_API_URL.replace(/\/$/, '')
  : '';
const API_BASE = `${API_ORIGIN}/api`;

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Something went wrong');
  }
  return data;
}

export const zyvoApi = {
  getBrand: () => request('/brand'),
  getProducts: (params = {}) => {
    const query = new URLSearchParams();
    if (params.category && params.category !== 'all') query.set('category', params.category);
    if (params.search) query.set('search', params.search);
    if (params.featured) query.set('featured', 'true');
    const qs = query.toString();
    return request(`/products${qs ? `?${qs}` : ''}`);
  },
  createCustomSet: (payload) =>
    request('/custom-sets', { method: 'POST', body: JSON.stringify(payload) }),
  createBooking: (payload) =>
    request('/bookings', { method: 'POST', body: JSON.stringify(payload) }),
  joinWaitlist: (payload) =>
    request('/waitlist', { method: 'POST', body: JSON.stringify(payload) }),
  sendInquiry: (payload) =>
    request('/inquiries', { method: 'POST', body: JSON.stringify(payload) }),
  placeOrder: (payload) =>
    request('/orders', { method: 'POST', body: JSON.stringify(payload) }),
  adminLogin: (passcode) =>
    request('/admin/login', { method: 'POST', body: JSON.stringify({ passcode }) }),
  adminOverview: (passcode) =>
    request('/admin/overview', { headers: { 'x-admin-passcode': passcode } }),
  adminCreateProduct: (passcode, payload) =>
    request('/admin/products', {
      method: 'POST',
      headers: { 'x-admin-passcode': passcode },
      body: JSON.stringify(payload)
    }),
  adminUpdateProduct: (passcode, id, payload) =>
    request(`/admin/products/${id}`, {
      method: 'PATCH',
      headers: { 'x-admin-passcode': passcode },
      body: JSON.stringify(payload)
    }),
  adminDeleteProduct: (passcode, id) =>
    request(`/admin/products/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-passcode': passcode }
    }),
  adminUpdateStatus: (passcode, resource, id, status) =>
    request(`/admin/${resource}/${id}`, {
      method: 'PATCH',
      headers: { 'x-admin-passcode': passcode },
      body: JSON.stringify({ status })
    })
};

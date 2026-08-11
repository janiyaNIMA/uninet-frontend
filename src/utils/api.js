/**
 * API Utility Helper
 * Formats API_BASE from VITE_API_URL and provides a clean fetch wrapper.
 */

export const getApiBaseUrl = () => {
  let url = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1').trim();
  url = url.replace(/\/+$/, '');
  if (!url.endsWith('/api/v1')) {
    url = `${url}/api/v1`;
  }
  return url;
};

export const API_BASE = getApiBaseUrl();

export const authHeader = () => ({
  'Authorization': `Bearer ${localStorage.getItem('uninet_token') || ''}`,
  'Content-Type': 'application/json',
});

export const fetchApi = (endpoint, options = {}) => {
  let cleanEndpoint = endpoint;
  if (cleanEndpoint.startsWith('/api/v1')) {
    cleanEndpoint = cleanEndpoint.replace(/^\/api\/v1/, '');
  }
  if (!cleanEndpoint.startsWith('/')) {
    cleanEndpoint = `/${cleanEndpoint}`;
  }

  const url = `${API_BASE}${cleanEndpoint}`;
  return fetch(url, options);
};

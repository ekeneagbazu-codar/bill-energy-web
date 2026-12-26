// src/services/api.js
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

/**
 * Universal API request wrapper
 * @param {string} endpoint - e.g. "/auth/login" or "/dashboard"
 * @param {object} options - fetch options (method, body, headers, etc.)
 */
export async function apiRequest(endpoint, options = {}) {
  // 1. Retrieve stored auth token if user is signed in
  const token = localStorage.getItem("authToken");

  // 2. Normalize endpoint (ensure leading slash)
  const normalizedEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;

  // 3. Set headers
  const isFormData = options.body instanceof FormData;
  const headers = {
    ...(!isFormData && { "Content-Type": "application/json" }),
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  // 4. Configure fetch
  const config = {
    ...options,
    headers,
  };

  // Auto stringify object bodies
  if (options.body && typeof options.body === "object" && !isFormData) {
    config.body = JSON.stringify(options.body);
  }

  // 5. Send request
  const response = await fetch(`${BASE_URL}${normalizedEndpoint}`, config);

  // 6. Handle HTTP error status (4xx, 5xx)
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const message =
      errorData.message ||
      errorData.title ||
      errorData.error ||
      `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  // 7. Parse response body if JSON
  const contentType = response.headers.get("content-type");
  if (contentType && contentType.includes("application/json")) {
    return response.json();
  }

  return response.text();
}

/**
 * Shorthand helper methods:
 * api.get('/endpoint')
 * api.post('/endpoint', { data })
 * api.put('/endpoint', { data })
 * api.delete('/endpoint')
 */
export const api = {
  get: (endpoint, options = {}) =>
    apiRequest(endpoint, { ...options, method: "GET" }),

  post: (endpoint, body, options = {}) =>
    apiRequest(endpoint, { ...options, method: "POST", body }),

  put: (endpoint, body, options = {}) =>
    apiRequest(endpoint, { ...options, method: "PUT", body }),

  delete: (endpoint, options = {}) =>
    apiRequest(endpoint, { ...options, method: "DELETE" }),
};

export default api;

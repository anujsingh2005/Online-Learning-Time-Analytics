const BASE_URL = "http://127.0.0.1:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
    },
    ...options,
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Request failed with ${response.status}`);
  }

  return response.json();
}

export const analyticsApi = {
  getSessions: () => request("/sessions"),
  addSession: (payload) =>
    request("/session", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  getSummary: () => request("/analysis/summary"),
  getStats: () => request("/analysis/stats"),
  getRegression: () => request("/analysis/regression"),
  getPrediction: () => request("/analysis/predict"),
  getIntegration: () => request("/analysis/integration"),
  getInterpolation: (x) => request(`/analysis/interpolate?x=${x}`),
  getODE: (tEnd) => request(`/analysis/ode?t_end=${tEnd}`),
  getOptimal: () => request("/analysis/optimal"),
  getFullAnalysis: () => request("/analysis/full"),
};
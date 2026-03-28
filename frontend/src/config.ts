// src/config.ts

/** Strip trailing slashes so `${API_BASE_URL}/login` is never `.../api/v1//login`. */
function normalizeApiBase(url: string): string {
  return url.trim().replace(/\/+$/, "");
}

const resolved =
  (import.meta.env.VITE_API_URL as string | undefined)?.trim() ||
  "http://127.0.0.1:8000/api/v1";

if (import.meta.env.PROD && resolved.includes("127.0.0.1")) {
  // eslint-disable-next-line no-console
  console.error(
    "[NAS LMS] VITE_API_URL is missing in this build. Set it in Netlify: Site configuration → Environment variables → VITE_API_URL = https://YOUR-RENDER-URL.onrender.com/api/v1 then redeploy."
  );
}

export const API_BASE_URL = normalizeApiBase(resolved);

export const endpoints = {
  login: `${API_BASE_URL}/login`,
  courses: `${API_BASE_URL}/courses`,
};

export default API_BASE_URL;
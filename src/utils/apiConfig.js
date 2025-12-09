// src/utils/apiConfig.js

/**
 * VITE_API_URL is the environment variable containing 
 * "https://vercel-deploy-five-rho.vercel.app" when deployed via Vercel.
 */
const VITE_API_URL = import.meta.env.VITE_API_URL;

/**
 * Constructs the base URL for API calls.
 * - In Production: Uses the Vercel deployed URL (e.g., "https://...").
 * - In Development: Uses an empty string (""), which defaults the path to
 * a relative path (e.g., "/api/rfp") which the Vite Proxy intercepts.
 */
export const BASE_API_URL = VITE_API_URL || "";
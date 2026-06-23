// API base URL. Override per environment with VITE_API_BASE_URL (see .env).
export const API_BASE =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ||
  'http://localhost:8000/v1';

// Public marketing constants.
export const APP_STORE_URL = 'https://apps.apple.com/app/pakiza';
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=app.pakiza.mobile';
export const SUPPORT_EMAIL = 'support@pakiza.app';
export const PRIVACY_EMAIL = 'privacy@pakiza.app';

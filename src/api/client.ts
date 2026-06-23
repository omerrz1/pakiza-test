import axios from 'axios';

import { API_BASE } from '../config';

// Public marketing site: unauthenticated requests only (e.g. contact / support
// form submissions). No tokens, no admin code ships in this bundle.
export const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
  timeout: 20000,
});

export function apiError(e: unknown, fallback = 'Something went wrong. Please try again.'): string {
  const detail = (e as { response?: { data?: { detail?: unknown } } })?.response?.data?.detail;
  if (typeof detail === 'string') return detail;
  if (Array.isArray(detail) && detail[0]?.msg) return String(detail[0].msg);
  return (e as { message?: string })?.message || fallback;
}

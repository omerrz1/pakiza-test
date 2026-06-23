import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Inject a Content-Security-Policy into the built index.html. Applied at build
 * only (dev/HMR is left alone). `connect-src` is locked to the app's own origin
 * plus the configured API origin; Google Fonts are explicitly allowed.
 *
 * Note: clickjacking protection (frame-ancestors / X-Frame-Options) and HSTS
 * must be set at the hosting/proxy layer - a <meta> CSP cannot enforce them.
 */
function injectCsp(apiBase: string): Plugin {
  let origin: string
  try {
    origin = new URL(apiBase).origin
  } catch {
    origin = ''
  }
  const wsOrigin = origin.replace(/^http/, 'ws')
  const connect = ["'self'", origin, wsOrigin].filter(Boolean).join(' ')
  const content = [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' data: https://fonts.gstatic.com",
    "img-src 'self' data: blob: https:",
    `connect-src ${connect}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ')
  return {
    name: 'inject-csp',
    apply: 'build',
    transformIndexHtml(html) {
      return html.replace(
        '</title>',
        `</title>\n    <meta http-equiv="Content-Security-Policy" content="${content}" />`,
      )
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), injectCsp(env.VITE_API_BASE_URL || 'http://localhost:8000/v1')],
  }
})

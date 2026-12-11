import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const normalizeUrl = (value) => {
  if (!value) return ''
  const trimmed = value.replace(/\/$/, '')
  return /^https?:\/\//.test(trimmed) ? trimmed : `https://${trimmed}`
}

const configuredUrl = normalizeUrl(process.env.VITE_SITE_URL)
const vercelUrl = normalizeUrl(
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL,
)
const siteUrl = configuredUrl || vercelUrl || 'http://localhost:5173'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'site-url-metadata',
      transformIndexHtml(html) {
        return html.replaceAll('%SITE_URL%', siteUrl)
      },
    },
  ],
  server: { port: 5173, open: false },
})

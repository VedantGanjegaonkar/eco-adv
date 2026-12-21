/**
 * The site's public address, for metadata that needs absolute URLs — above all
 * og:image, which WhatsApp, Instagram and Facebook fetch to draw a link preview.
 *
 * NEXT_PUBLIC_SITE_URL wins when it is a real address. When it is missing or
 * still the localhost value from .env.example, fall back on Vercel's own
 * production domain, so a preview never points at localhost.
 */
export function siteUrl(): URL {
  const env = process.env.NEXT_PUBLIC_SITE_URL
  if (env && !/localhost|127\.0\.0\.1/.test(env)) return new URL(env)
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
  if (vercel) return new URL(`https://${vercel}`)
  return new URL(env ?? 'http://localhost:3000')
}

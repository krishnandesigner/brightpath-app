import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'
import http from 'node:http'
import https from 'node:https'

/**
 * Lightweight dynamic TTS proxy for local dev & preview (zero API key needed).
 * - Malayalam (`lang=ml`): routes to local Mozhi-TTS server (http://127.0.0.1:5055)
 *   for natural offline Malayalam voices, falling back to Google TTS if unavailable.
 * - English (`en-IN`) & Hindi (`hi`): streams audio/mpeg directly via Google TTS.
 * For production deployment, point VITE_TTS_API_URL at your hosted /api/tts endpoint.
 */
function localTtsPlugin(): Plugin {
  const handleGoogleFallback = (
    lang: string,
    text: string,
    res: {
      statusCode: number
      setHeader: (name: string, value: string) => void
      end: (body?: string | Buffer) => void
    }
  ) => {
    const targetUrl =
      `https://translate.google.com/translate_tts?ie=UTF-8&tl=${encodeURIComponent(lang)}` +
      `&client=tw-ob&ttsspeed=0.92&q=${encodeURIComponent(text.slice(0, 190))}`

    const upstream = https.get(
      targetUrl,
      { headers: { 'User-Agent': 'Mozilla/5.0' } },
      (upRes) => {
        if ((upRes.statusCode ?? 500) >= 400) {
          res.statusCode = upRes.statusCode ?? 502
          res.end('TTS upstream error')
          return
        }
        const chunks: Buffer[] = []
        upRes.on('data', (chunk: Buffer) => chunks.push(chunk))
        upRes.on('end', () => {
          const buf = Buffer.concat(chunks)
          res.statusCode = 200
          res.setHeader('Content-Type', 'audio/mpeg')
          res.setHeader('Cache-Control', 'no-store')
          res.end(buf)
        })
      }
    )
    upstream.on('error', () => {
      res.statusCode = 502
      res.end('TTS request failed')
    })
  }

  const handleRequest = (
    req: { url?: string },
    res: {
      statusCode: number
      setHeader: (name: string, value: string) => void
      end: (body?: string | Buffer) => void
    },
    next: () => void
  ) => {
    const rawUrl = req.url ?? ''
    if (!rawUrl.startsWith('/api/tts')) {
      next()
      return
    }
    const parsed = new URL(rawUrl, 'http://localhost')
    const lang = (parsed.searchParams.get('lang') ?? 'ml').replace(/[^a-zA-Z-]/g, '')
    const text = (parsed.searchParams.get('text') ?? '').trim()
    const voice = (parsed.searchParams.get('voice') ?? 'Thara').replace(/[^a-zA-Z]/g, '')
    if (!text) {
      res.statusCode = 400
      res.end('Missing text')
      return
    }

    const engine = (parsed.searchParams.get('engine') ?? 'google').toLowerCase()
    if (lang.toLowerCase().startsWith('ml') && engine === 'mozhi') {
      const mozhiUrl =
        `http://127.0.0.1:5055/tts?voice=${encodeURIComponent(voice || 'Thara')}` +
        `&text=${encodeURIComponent(text.slice(0, 500))}`
      const mozhiReq = http.get(mozhiUrl, { timeout: 15000 }, (upRes) => {
        if ((upRes.statusCode ?? 500) >= 400) {
          upRes.resume()
          handleGoogleFallback(lang, text, res)
          return
        }
        const chunks: Buffer[] = []
        upRes.on('data', (chunk: Buffer) => chunks.push(chunk))
        upRes.on('end', () => {
          const buf = Buffer.concat(chunks)
          if (buf.length < 100) {
            handleGoogleFallback(lang, text, res)
            return
          }
          res.statusCode = 200
          res.setHeader('Content-Type', 'audio/wav')
          res.setHeader('Cache-Control', 'public, max-age=86400')
          res.end(buf)
        })
      })
      mozhiReq.on('timeout', () => {
        mozhiReq.destroy()
        handleGoogleFallback(lang, text, res)
      })
      mozhiReq.on('error', () => {
        handleGoogleFallback(lang, text, res)
      })
      return
    }

    handleGoogleFallback(lang, text, res)
  }

  return {
    name: 'brightpath-local-tts',
    configureServer(server) {
      server.middlewares.use(handleRequest)
    },
    configurePreviewServer(server) {
      server.middlewares.use(handleRequest)
    },
  }
}

export default defineConfig({
  server: {
    allowedHosts: true,
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
      '/images/uploads': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
    },
  },
  preview: {
    allowedHosts: true,
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
      '/images/uploads': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
    },
  },
  plugins: [
    localTtsPlugin(),
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icons/*.png', 'images/*.png', 'images/*.jpg'],
      manifest: {
        name: 'BrightPath – Interactive ICSE Learning',
        short_name: 'BrightPath',
        description: 'Interactive ICSE learning platform for Classes 1–5 with lessons, quizzes, challenges, AI tutor, and progress tracking.',
        theme_color: '#3B7FA6',
        background_color: '#FFFFFF',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        icons: [
          {
            src: '/icons/pwa-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/icons/pwa-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: '/icons/pwa-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,jpg,ico,woff2}'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
      },
    }),
  ],
})

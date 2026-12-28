import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

function redirectLegacyVeille() {
  const redirect = (req, res, next) => {
    const raw = req.url || ''
    const queryIndex = raw.indexOf('?')
    const pathname = queryIndex === -1 ? raw : raw.slice(0, queryIndex)
    const search = queryIndex === -1 ? '' : raw.slice(queryIndex)
    if (pathname === '/fr/veille' || pathname === '/fr/veille/') {
      res.statusCode = 308
      res.setHeader('Location', '/fr/revue/' + search)
      res.end()
      return
    }
    next()
  }

  return {
    name: 'redirect-legacy-veille',
    configureServer(server) {
      server.middlewares.use(redirect)
    },
    configurePreviewServer(server) {
      server.middlewares.use(redirect)
    }
  }
}

export default defineConfig({
  plugins: [react(), redirectLegacyVeille()]
})

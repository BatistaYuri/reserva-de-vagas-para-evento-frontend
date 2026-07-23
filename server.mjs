import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { createServer, request as httpRequest } from 'node:http'
import { request as httpsRequest } from 'node:https'
import { extname, join, normalize } from 'node:path'

const configuredPort = Number(process.env.PORT ?? 3000)

if (!Number.isInteger(configuredPort) || configuredPort < 1 || configuredPort > 65_535) {
  throw new Error('PORT deve ser um número inteiro entre 1 e 65535.')
}

const apiBaseUrl = new URL(
  process.env.API_URL ?? process.env.VITE_API_URL ?? 'http://localhost:8080',
)

if (!['http:', 'https:'].includes(apiBaseUrl.protocol)) {
  throw new Error('API_URL deve usar o protocolo HTTP ou HTTPS.')
}

const distDirectory = join(import.meta.dirname, 'dist')
const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
}

async function resolveFile(requestUrl) {
  const pathname = decodeURIComponent(new URL(requestUrl, 'http://localhost').pathname)
  const relativePath = normalize(pathname).replace(/^(\.\.[/\\])+/, '').replace(/^[/\\]+/, '')
  const candidate = join(distDirectory, relativePath)

  try {
    if ((await stat(candidate)).isFile()) {
      return candidate
    }
  } catch {
    // Client-side routes are served by the SPA entry point.
  }

  return join(distDirectory, 'index.html')
}

function proxyApiRequest(request, response, requestUrl) {
  const targetUrl = new URL(apiBaseUrl)
  targetUrl.pathname = requestUrl.pathname
  targetUrl.search = requestUrl.search
  targetUrl.hash = ''
  const forwardedHeaders = {
    ...request.headers,
    host: targetUrl.host,
    'x-forwarded-host': request.headers.host ?? '',
    'x-forwarded-proto': request.headers['x-forwarded-proto'] ?? 'http',
  }
  const sendRequest = targetUrl.protocol === 'https:' ? httpsRequest : httpRequest

  const proxyRequest = sendRequest(
    targetUrl,
    {
      method: request.method,
      headers: forwardedHeaders,
    },
    (proxyResponse) => {
      response.writeHead(proxyResponse.statusCode ?? 502, proxyResponse.headers)
      proxyResponse.pipe(response)
    },
  )

  proxyRequest.on('error', () => {
    if (!response.headersSent) {
      response.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' })
    }

    response.end(JSON.stringify({ message: 'Não foi possível conectar à API.' }))
  })

  request.on('aborted', () => proxyRequest.destroy())
  request.pipe(proxyRequest)
}

const server = createServer(async (request, response) => {
  try {
    const requestUrl = new URL(request.url ?? '/', 'http://localhost')

    if (requestUrl.pathname === '/health') {
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        response.writeHead(405, { Allow: 'GET, HEAD' })
        return response.end()
      }

      response.writeHead(200, {
        'Cache-Control': 'no-store',
        'Content-Type': 'application/json; charset=utf-8',
      })
      return response.end(request.method === 'HEAD' ? undefined : JSON.stringify({ status: 'ok' }))
    }

    if (requestUrl.pathname === '/api' || requestUrl.pathname.startsWith('/api/')) {
      return proxyApiRequest(request, response, requestUrl)
    }

    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.writeHead(405, { Allow: 'GET, HEAD' })
      return response.end()
    }

    const file = await resolveFile(request.url ?? '/')
    const isEntryPoint = file === join(distDirectory, 'index.html')
    const isVersionedAsset = requestUrl.pathname.startsWith('/assets/')

    response.writeHead(200, {
      'Cache-Control': isEntryPoint
        ? 'no-cache'
        : isVersionedAsset
          ? 'public, max-age=31536000, immutable'
          : 'public, max-age=3600',
      'Content-Type': contentTypes[extname(file)] ?? 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff',
    })

    if (request.method === 'HEAD') {
      return response.end()
    }

    const stream = createReadStream(file)
    stream.on('error', () => {
      if (!response.headersSent) {
        response.writeHead(500)
      }

      response.end('Internal Server Error')
    })
    stream.pipe(response)
  } catch {
    response.writeHead(400).end('Bad Request')
  }
})

function shutDown() {
  server.close((error) => {
    process.exitCode = error ? 1 : 0
  })
}

server.listen(configuredPort, '0.0.0.0', () => {
  console.log(`Frontend disponível na porta ${configuredPort}.`)
})

process.on('SIGINT', shutDown)
process.on('SIGTERM', shutDown)

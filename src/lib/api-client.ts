const API_BASE_PATH = '/api/v1'

type ApiRequestOptions = RequestInit & {
  accessToken?: string
  expectedStatus?: number
}

type UnauthorizedHandler = () => void

let unauthorizedHandler: UnauthorizedHandler | null = null

export function setUnauthorizedHandler(handler: UnauthorizedHandler) {
  unauthorizedHandler = handler

  return () => {
    if (unauthorizedHandler === handler) {
      unauthorizedHandler = null
    }
  }
}

export class ApiError extends Error {
  readonly status: number
  readonly data: unknown

  constructor(status: number, data: unknown) {
    super(`A API respondeu com o status ${status}.`)
    this.name = 'ApiError'
    this.status = status
    this.data = data
  }
}

export class NetworkError extends Error {
  constructor(cause: unknown) {
    super('Não foi possível conectar à API.', { cause })
    this.name = 'NetworkError'
  }
}

async function parseResponse(response: Response): Promise<unknown> {
  if (response.status === 204 || response.status === 205) {
    return undefined
  }

  const responseText = await response.text()

  if (!responseText) {
    return undefined
  }

  const contentType = response.headers.get('content-type')

  if (contentType?.includes('application/json')) {
    try {
      return JSON.parse(responseText) as unknown
    } catch {
      return responseText
    }
  }

  return responseText
}

function createApiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`

  return `${API_BASE_PATH}${normalizedPath}`
}

export async function apiRequest<T = void>(path: string, options: ApiRequestOptions = {}): Promise<T> {
  const { accessToken, expectedStatus, ...requestOptions } = options
  const headers = new Headers(requestOptions.headers)

  if (requestOptions.body != null && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  if (accessToken) {
    headers.set('Authorization', `Bearer ${accessToken}`)
  }

  let response: Response

  try {
    response = await fetch(createApiUrl(path), {
      ...requestOptions,
      headers,
    })
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw error
    }

    throw new NetworkError(error)
  }

  const data = await parseResponse(response)

  if (!response.ok) {
    if (response.status === 401 && accessToken) {
      unauthorizedHandler?.()
    }

    throw new ApiError(response.status, data)
  }

  if (expectedStatus !== undefined && response.status !== expectedStatus) {
    throw new ApiError(response.status, data)
  }

  return data as T
}

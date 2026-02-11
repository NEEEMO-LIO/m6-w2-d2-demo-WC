// A tiny wrapper around window.fetch() for demo purposes

export async function client(endpoint, { body, ...customConfig } = {}) {
  const headers = { 'Content-Type': 'application/json' }

  const config = {
    method: body ? 'POST' : 'GET',
    ...customConfig,
    headers: {
      ...headers,
      ...customConfig.headers,
    },
  }

  if (body) {
    config.body = JSON.stringify(body)
  }

  const response = await window.fetch(endpoint, config)

  // Fake server returns JSON
  const data = await response.json()

  if (!response.ok) {
    return Promise.reject(data)
  }

  return data
}

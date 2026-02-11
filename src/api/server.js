// Fake REST API server for demo
// Provides:
//   GET  /fakeApi/todos
//   POST /fakeApi/todos

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

let nextTodoId = 6

let todos = [
  { id: 1, text: 'Buy toys', completed: false, color: 'blue' },
  { id: 2, text: 'Buy cheese', completed: false },
  { id: 3, text: 'Buy bread', completed: false },
  { id: 4, text: 'Clean yard', completed: false },
  { id: 5, text: 'Clean car', completed: false },
]

// Monkey-patch fetch so the app can call window.fetch normally
const originalFetch = window.fetch.bind(window)

window.fetch = async (url, options = {}) => {
  const { method = 'GET' } = options
  const urlObj = new URL(url, window.location.origin)

  if (!urlObj.pathname.startsWith('/fakeApi/')) {
    return originalFetch(url, options)
  }

  await delay(400)

  // GET todos
  if (urlObj.pathname === '/fakeApi/todos' && method.toUpperCase() === 'GET') {
    return new Response(JSON.stringify({ todos }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  // POST new todo
  if (urlObj.pathname === '/fakeApi/todos' && method.toUpperCase() === 'POST') {
    const bodyText = options.body || '{}'
    const body = JSON.parse(bodyText)

    const newTodo = {
      id: nextTodoId++,
      text: body.text ?? '',
      completed: false,
    }

    todos.push(newTodo)

    return new Response(JSON.stringify({ todo: newTodo }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  return new Response(JSON.stringify({ error: 'Not Found' }), {
    status: 404,
    headers: { 'Content-Type': 'application/json' },
  })
}

import {
  createSlice,
  createAsyncThunk,
  createSelector,
  nanoid,
} from '@reduxjs/toolkit'
import { client } from '../../api/client'
import { StatusFilters } from '../filters/filtersSlice'

// Thunk to fetch initial todos from the fake API
export const fetchTodos = createAsyncThunk('todos/fetchTodos', async () => {
  const response = await client.get('/fakeApi/todos')
  return response.todos
})

// Thunk to save a new todo to the fake API
export const saveNewTodo = createAsyncThunk(
  'todos/saveNewTodo',
  async (text) => {
    const initialTodo = { text, completed: false }
    const response = await client.post('/fakeApi/todos', { todo: initialTodo })
    return response.todo
  }
)

const initialState = []

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    todoAdded: {
      reducer(state, action) {
        state.push(action.payload)
      },
      prepare(text) {
        return {
          payload: {
            id: nanoid(),
            text,
            completed: false,
          },
        }
      },
    },
    todoToggled(state, action) {
      const todoId = action.payload
      const todo = state.find((t) => t.id === todoId)
      if (todo) {
        todo.completed = !todo.completed
      }
    },
    todoColorSelected(state, action) {
      const { todoId, color } = action.payload
      const todo = state.find((t) => t.id === todoId)
      if (todo) {
        todo.color = color
      }
    },
    todoDeleted(state, action) {
      const todoId = action.payload
      return state.filter((t) => t.id !== todoId)
    },
    allCompleted(state) {
      state.forEach((t) => {
        t.completed = true
      })
    },
    completedCleared(state) {
      return state.filter((t) => !t.completed)
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchTodos.fulfilled, (state, action) => {
        return action.payload
      })
      .addCase(saveNewTodo.fulfilled, (state, action) => {
        state.push(action.payload)
      })
  },
})

export const {
  todoAdded,
  todoToggled,
  todoColorSelected,
  todoDeleted,
  allCompleted,
  completedCleared,
} = todosSlice.actions

export default todosSlice.reducer

// Basic selectors
export const selectTodos = (state) => state.todos
export const selectTodoById = (state, todoId) =>
  state.todos.find((todo) => todo.id === todoId)

// --- Derived selectors ---
export const selectRemainingTodos = createSelector([selectTodos], (todos) => {
  return todos.filter((todo) => !todo.completed).length
})

export const selectFilteredTodos = createSelector(
  [selectTodos, (state) => state.filters],
  (todos, filters) => {
    const { status, colors } = filters

    const showAllCompletions = status === StatusFilters.All
    if (showAllCompletions && colors.length === 0) {
      return todos
    }

    const completedStatus = status === StatusFilters.Completed
    const activeStatus = status === StatusFilters.Active

    return todos.filter((todo) => {
      const statusMatches =
        showAllCompletions ||
        (completedStatus && todo.completed) ||
        (activeStatus && !todo.completed)

      const colorMatches = colors.length === 0 || colors.includes(todo.color)

      return statusMatches && colorMatches
    })
  }
)

export const selectTodoIds = createSelector([selectTodos], (todos) =>
  todos.map((t) => t.id)
)

export const selectFilteredTodoIds = createSelector(
  [selectFilteredTodos],
  (todos) => todos.map((t) => t.id)
)

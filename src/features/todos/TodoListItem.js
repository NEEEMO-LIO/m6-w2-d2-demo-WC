import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { availableColors } from '../filters/colors'
import {
  selectTodoById,
  todoToggled,
  todoColorSelected,
  todoDeleted
} from './todosSlice'

import { ReactComponent as TimesSolid } from './times-solid.svg'

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1)

export default function TodoListItem({ id }) {
  const todo = useSelector((state) => selectTodoById(state, id))
  const dispatch = useDispatch()

  if (!todo) return null

  const { text, completed, color } = todo

  const colorOptions = availableColors.map((c) => (
    <option key={c} value={c}>
      {capitalize(c)}
    </option>
  ))

  function handleCompletedChanged() {
    dispatch(todoToggled(todo.id))
  }

  function handleColorChanged(e) {
    dispatch(
      todoColorSelected({
        todoId: todo.id,
        color: e.target.value
      })
    )
  }

  function handleDelete() {
    dispatch(todoDeleted(todo.id))
  }

  return (
    <li>
      <div className="view">
        <div className="segment label">
          <input
            className="toggle"
            type="checkbox"
            checked={completed}
            onChange={handleCompletedChanged}
          />
          <div className="todo-text">{text}</div>
        </div>

        <div className="segment buttons">
          <select
            className="colorPicker"
            value={color || ''}
            onChange={handleColorChanged}
          >
            <option value=""></option>
            {colorOptions}
          </select>

          <button className="destroy" onClick={handleDelete}>
            <TimesSolid />
          </button>
        </div>
      </div>
    </li>
  )
}

import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { saveNewTodo } from '../todos/todosSlice'

export default function Header() {
  const [text, setText] = useState('')
  const dispatch = useDispatch()

  const onChange = (e) => setText(e.target.value)

  const onKeyDown = (e) => {
    if (e.key === 'Enter') {
      const trimmed = text.trim()
      if (!trimmed) return
      dispatch(saveNewTodo(trimmed))
      setText('')
    }
  }

  return (
    <header className="header">
      <input
        className="new-todo"
        placeholder="What needs to be done?"
        value={text}
        onChange={onChange}
        onKeyDown={onKeyDown}
      />
    </header>
  )
}

import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

interface Todo {
  id: string
  text: string
  done: boolean
}

type Filter = 'all' | 'active' | 'done'

const STORAGE_KEY = 'react-showcase.todos'
const FILTERS: Filter[] = ['all', 'active', 'done']

function loadTodos(): Todo[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as Todo[]
  } catch {
    return []
  }
}

function App() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos)
  const [text, setText] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  const add = (event: FormEvent) => {
    event.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) {
      return
    }
    setTodos(current => [...current, { id: crypto.randomUUID(), text: trimmed, done: false }])
    setText('')
  }

  const toggle = (id: string) => setTodos(current => current.map(todo => (todo.id === id ? { ...todo, done: !todo.done } : todo)))
  const remove = (id: string) => setTodos(current => current.filter(todo => todo.id !== id))
  const clearDone = () => setTodos(current => current.filter(todo => !todo.done))

  const visible = todos.filter(todo => filter === 'all' || (filter === 'done') === todo.done)
  const left = todos.filter(todo => !todo.done).length

  return (
    <main className="app">
      <h1>Todos</h1>

      <form className="add" onSubmit={add}>
        <input value={text} onChange={event => setText(event.target.value)} placeholder="What needs doing?" aria-label="New todo" />
        <button type="submit" disabled={!text.trim()}>
          Add
        </button>
      </form>

      <ul className="todos">
        {visible.map(todo => (
          <li key={todo.id} className={todo.done ? 'done' : undefined}>
            <label>
              <input type="checkbox" checked={todo.done} onChange={() => toggle(todo.id)} />
              <span>{todo.text}</span>
            </label>
            <button type="button" className="remove" onClick={() => remove(todo.id)} aria-label={`Delete ${todo.text}`}>
              ×
            </button>
          </li>
        ))}
        {visible.length === 0 && <li className="empty">{todos.length === 0 ? 'Nothing yet. Add your first todo.' : 'Nothing here.'}</li>}
      </ul>

      <footer className="bar">
        <span>
          {left} {left === 1 ? 'item' : 'items'} left
        </span>
        <div className="filters">
          {FILTERS.map(name => (
            <button key={name} type="button" className={filter === name ? 'active' : undefined} onClick={() => setFilter(name)}>
              {name}
            </button>
          ))}
        </div>
        <button type="button" onClick={clearDone} disabled={left === todos.length}>
          Clear done
        </button>
      </footer>
    </main>
  )
}

export default App

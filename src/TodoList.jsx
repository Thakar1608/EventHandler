import { useState, useEffect } from 'react'
import './TodoList.css'

function TodoList() {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editValue, setEditValue] = useState('')

  useEffect(() => {
    const savedTasks = localStorage.getItem('todoTasks')
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('todoTasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = () => {
    if (input.trim() === '') return
    const newTask = {
      id: Date.now(),
      text: input,
      completed: false
    }
    setTasks([...tasks, newTask])
    setInput('')
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const toggleComplete = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const startEdit = (id, text) => {
    setEditingId(id)
    setEditValue(text)
  }

  const saveEdit = (id) => {
    if (editValue.trim() === '') return
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, text: editValue } : task
    ))
    setEditingId(null)
    setEditValue('')
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditValue('')
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask()
    }
  }

  const handleEditKeyPress = (e, id) => {
    if (e.key === 'Enter') {
      saveEdit(id)
    } else if (e.key === 'Escape') {
      cancelEdit()
    }
  }

  const completedCount = tasks.filter(task => task.completed).length

  return (
    <div className="todo-container">
      <div className="todo-header">
        <h1 className="todo-title">Task List</h1>
        <p className="todo-subtitle">
          {completedCount} of {tasks.length} completed
        </p>
      </div>

      <div className="todo-input-section">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Add a new task..."
          className="todo-input"
        />
        <button onClick={addTask} className="btn-add">
          <span className="plus-icon">+</span>
        </button>
      </div>

      <div className="todo-list">
        {tasks.length === 0 ? (
          <div className="empty-state">
            <p className="empty-message">No tasks yet. Add one to get started!</p>
          </div>
        ) : (
          tasks.map(task => (
            <div key={task.id} className={`todo-item ${task.completed ? 'completed' : ''}`}>
              <div className="todo-item-content">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleComplete(task.id)}
                  className="todo-checkbox"
                />
                {editingId === task.id ? (
                  <input
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    onKeyDown={(e) => handleEditKeyPress(e, task.id)}
                    autoFocus
                    className="todo-edit-input"
                  />
                ) : (
                  <span className="todo-text">{task.text}</span>
                )}
              </div>
              <div className="todo-actions">
                {editingId === task.id ? (
                  <>
                    <button
                      onClick={() => saveEdit(task.id)}
                      className="btn-save"
                      title="Save"
                    >
                      ✓
                    </button>
                    <button
                      onClick={cancelEdit}
                      className="btn-cancel"
                      title="Cancel"
                    >
                      ✕
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => startEdit(task.id, task.text)}
                      className="btn-edit"
                      title="Edit"
                    >
                      ✎
                    </button>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="btn-delete"
                      title="Delete"
                    >
                      🗑
                    </button>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default TodoList

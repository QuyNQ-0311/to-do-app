import React, { useState } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all');

  function handleAddTodo() {
    if (inputValue === '') {
      return;
    }
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      active: true
    };
    setTodos([...todos, newTodo]);
    setInputValue('');
  }

  function handleToggle(id) {
    const updatedTodos = todos.map(todo => {
      if (todo.id === id) {
        return { ...todo, active: !todo.active };
      }
      return todo;
    });
    setTodos(updatedTodos);
  }

  function handleDelete(id) {
    const newTodos = todos.filter(todo => todo.id !== id);
    setTodos(newTodos);
  }

  function handleDeleteAll() {
    const newTodos = todos.filter(todo => todo.active === true);
    setTodos(newTodos);
  }

  let displayTodos = [];
  if (filter === 'all') {
    displayTodos = todos;
  } else if (filter === 'active') {
    displayTodos = todos.filter(todo => todo.active === true);
  } else if (filter === 'completed') {
    displayTodos = todos.filter(todo => todo.active === false);
  }

  let showAddInput = false;
  if (filter === 'all' || filter === 'active') {
    showAddInput = true;
  }

  return (
    <div className="app-container">
      <div className="app-wrapper">
        <h1 className="app-title">#todo</h1>
        
        <div className="tabs-container">
          <button 
            onClick={() => setFilter('all')}
            className={filter === 'all' ? 'tab-button active' : 'tab-button'}
          >
            All
          </button>
          <button 
            onClick={() => setFilter('active')}
            className={filter === 'active' ? 'tab-button active' : 'tab-button'}
          >
            Active
          </button>
          <button 
            onClick={() => setFilter('completed')}
            className={filter === 'completed' ? 'tab-button active' : 'tab-button'}
          >
            Completed
          </button>
        </div>

        {showAddInput && (
          <div className="input-section">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="add details"
              className="input-field"
            />
            <button onClick={handleAddTodo} className="add-button">
              Add
            </button>
          </div>
        )}

        <div className="todo-list">
          {displayTodos.length === 0 ? (
            <p className="empty-message">
              {filter === 'all' && 'No tasks yet. Add one above!'}
              {filter === 'active' && 'No active tasks.'}
              {filter === 'completed' && 'No completed tasks.'}
            </p>
          ) : (
            <>
              {displayTodos.map(todo => (
                <div key={todo.id} className="todo-item">
                  <input
                    type="checkbox"
                    checked={!todo.active}
                    onChange={() => handleToggle(todo.id)}
                    className="todo-checkbox"
                  />
                  <span className={todo.active ? 'todo-text' : 'todo-text completed'}>
                    {todo.text}
                  </span>
                  {filter === 'completed' && !todo.active && (
                    <button
                      onClick={() => handleDelete(todo.id)}
                      className="delete-button"
                    >
                      <i className="ph ph-trash trash-icon"></i>
                    </button>
                  )}
                </div>
              ))}
              {filter === 'completed' && displayTodos.length > 0 && (
                <div className="delete-all-container">
                  <button onClick={handleDeleteAll} className="delete-all-button">
                    <i className="ph ph-trash trash-icon"></i>
                    <span>delete all</span>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;

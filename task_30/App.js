// Task 30: React Basics - State Management with useState

import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '5px', margin: '10px' }}>
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(count + 1)} style={{ padding: '10px 20px', margin: '5px', cursor: 'pointer' }}>
        Increment
      </button>
      <button onClick={() => setCount(count - 1)} style={{ padding: '10px 20px', margin: '5px', cursor: 'pointer' }}>
        Decrement
      </button>
      <button onClick={() => setCount(0)} style={{ padding: '10px 20px', margin: '5px', cursor: 'pointer' }}>
        Reset
      </button>
    </div>
  );
}

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  
  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
      setInput('');
    }
  };
  
  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };
  
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };
  
  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '5px', margin: '10px' }}>
      <h2>Todo List</h2>
      <div style={{ marginBottom: '15px' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          placeholder="Add a new todo"
          style={{ padding: '10px', marginRight: '10px', width: '200px' }}
        />
        <button onClick={addTodo} style={{ padding: '10px 20px', cursor: 'pointer' }}>
          Add
        </button>
      </div>
      
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map(todo => (
          <li key={todo.id} style={{ padding: '10px', margin: '5px 0', backgroundColor: '#f5f5f5', borderRadius: '3px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span
              onClick={() => toggleTodo(todo.id)}
              style={{
                textDecoration: todo.completed ? 'line-through' : 'none',
                cursor: 'pointer',
                flex: 1
              }}
            >
              {todo.text}
            </span>
            <button
              onClick={() => deleteTodo(todo.id)}
              style={{ padding: '5px 10px', cursor: 'pointer', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '3px' }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
      <p>Total todos: {todos.length} | Completed: {todos.filter(t => t.completed).length}</p>
    </div>
  );
}

function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', maxWidth: '600px', margin: '0 auto' }}>
      <h1>React State Management Demo</h1>
      <Counter />
      <TodoList />
    </div>
  );
}

export default App;

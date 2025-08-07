import { useState } from 'react';

export default function TodoList() {
  const [todos, setTodos] = useState(['']);
  const [inputValue, setInputValue] = useState('');

  const addTodo = () => {
    if (inputValue.trim()) {
      setTodos([...todos, inputValue]);
      setInputValue('');
    }
  };

  return (
    <div style={{ 
      margin: '20px auto',      
      maxWidth: '400px',
      textAlign: 'center',
      border: '1px solid #ddd',  
      padding: '20px',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <h3>Todo List</h3>
      <div style={{ marginBottom: '10px' }}>
        <input 
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          style={{ padding: '8px', marginRight: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
          placeholder="Add new todo..."
        />
        <button 
          onClick={addTodo}
          style={{ padding: '8px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}
        >
          Add
        </button>
      </div>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map((todo, index) => (
          <li key={index} style={{ 
            padding: '10px', 
            backgroundColor: '#f8f9fa', 
            margin: '5px 0', 
            borderRadius: '4px',
            border: '1px solid #dee2e6'
          }}>
            {todo}
          </li>
        ))}
      </ul>
    </div>
  );
}
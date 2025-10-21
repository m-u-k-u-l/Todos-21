import React, { useState, useEffect } from 'react';
import './App.css';

function App() {

  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // Load todos form localstorage
  useEffect(() => {
    const stored = localStorage.getItem("todos");
    if (stored) {
      setTodos(JSON.parse(stored));
    }
  }, [])

  //Save todos to localstore 
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Add todos
  const handleAdd = () => {
    if (!input.trim()) return;
    if (editIndex !== null) {
      const updated = [...todos];
      updated[editIndex] = input;
      setTodos(updated);
      setEditIndex(null);
    } else {
      setTodos([...todos, input]);
    }
    setInput("");
  }

  // Edit a Todos Item
  const handleEdit = (index) => {
    setInput(todos[index]);
    setEditIndex(index);
  }

  // Delete a Todo Item
  const handleDelete = (index) => {
    const filtered = todos.filter((_, i) => i !== index);
    setTodos(filtered)
  }


  return (
    <div className="App">
      <h1>TODOS</h1>

      <input
        type='text'
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder='Enter Task'
      />

      <button onClick={handleAdd}>
        Add
      </button>


      <h2>Todos List</h2>
      {todos.map((todo, index) => (
        <li key={index}>
          
          {todo}

          <button onClick={() => handleEdit(index)}>Edit</button>

          <button onClick={() => handleDelete(index)}>Delete</button>

        </li>
      ))}


    </div>
  );
}

export default App;

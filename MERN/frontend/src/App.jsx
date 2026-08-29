import { useState, useEffect } from 'react';
import './index.css';

const API_URL = 'http://localhost:5000/api/items';

function App() {
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState('');
  const [editingId, setEditingId] = useState(null);


  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setItems(data))
      .catch(err => console.error("Error fetching items:", err));
  }, []);


  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (editingId) {
      fetch(`${API_URL}/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title })
      })
      .then(res => res.json())
      .then(updatedItem => {
        setItems(items.map(item => item.id === editingId ? updatedItem : item));
        setEditingId(null);
        setTitle('');
      });
    } else {
      fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, completed: false })
      })
      .then(res => res.json())
      .then(newItem => {
        setItems([...items, newItem]);
        setTitle('');
      });
    }
  };


  const handleDelete = (id) => {
    fetch(`${API_URL}/${id}`, { method: 'DELETE' })
      .then(() => setItems(items.filter(item => item.id !== id)));
  };


  const toggleComplete = (item) => {
    fetch(`${API_URL}/${item.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: !item.completed })
    })
    .then(res => res.json())
    .then(updatedItem => {
      setItems(items.map(i => i.id === item.id ? updatedItem : i));
    });
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setTitle(item.title);
  };

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">Task Manager</h1>
        <p className="subtitle">MERN Stack (No Database) CRUD</p>
        
        <form onSubmit={handleSubmit} className="form-group">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs to be done?"
            className="input-field"
          />
          <button type="submit" className="btn-primary">
            {editingId ? 'Update' : 'Add'}
          </button>
        </form>

        <ul className="item-list">
          {items.map(item => (
            <li key={item.id} className={`item ${item.completed ? 'completed' : ''}`}>
              <div className="item-content" onClick={() => toggleComplete(item)}>
                <span className="checkbox">
                   {item.completed && <span className="checkmark">✔</span>}
                </span>
                <span className="item-title">{item.title}</span>
              </div>
              <div className="item-actions">
                <button onClick={() => handleEdit(item)} className="btn-icon edit" title="Edit">✎</button>
                <button onClick={() => handleDelete(item.id)} className="btn-icon delete" title="Delete">🗑</button>
              </div>
            </li>
          ))}
          {items.length === 0 && <p className="empty-state">No tasks available.</p>}
        </ul>
      </div>
    </div>
  );
}

export default App;

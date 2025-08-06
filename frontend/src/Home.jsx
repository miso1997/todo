import React, { useState, useEffect } from 'react';
import Create from './Create';
import './index.css';
import axios from 'axios';

const Home = () => {
  const [todo, setTodo] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3000/get')
      .then(result => setTodo(result.data))
      .catch(err => console.error(err));
  }, []);

  const handledelete = (id) => {
    axios.delete(`http://localhost:3000/delete/${id}`)
      .then(() => {
        setTodo(prev => prev.filter(item => item._id !== id))
      })
      .catch(err => console.log(err))
  }


  const handleToggle = (id, currentStatus) => {
    axios.put(`http://localhost:3000/update/${id}`, { completed: !currentStatus })
      .then(() => {
        setTodo(prev => prev.map(item =>
          item._id === id ? { ...item, completed: !currentStatus } : item
        ));
      })
      .catch(err => console.log(err));
  };

  return (
    <div className="home">
      <h2>Todo List</h2>
      <Create />

      {
        todo.length === 0 ? (
          <div><h2>No record</h2></div>
        ) : (
          todo.map((item, index) => (
            <div key={index} className="todo-item">
              <input
                type="checkbox"
                checked={item.completed}
                onChange={() => handleToggle(item._id, item.completed)}
              />
              <span style={{ textDecoration: item.completed ? 'line-through' : 'none' }}>
                {item.task}
              </span>
              <button onClick={() => handledelete(item._id)}>X</button>
            </div>
          ))

        )
      }
    </div>
  );
};

export default Home;

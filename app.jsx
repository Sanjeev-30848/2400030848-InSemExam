import React, { useState } from 'react';
import './App.css';

function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [newTaskText, setNewTaskText] = useState('');

  const handleInputChange = (e) => setNewTaskText(e.target.value);

  const handleAddTask = () => {
    if (newTaskText.trim() === '') return;
    const newTaskId = Date.now();
    setTasks(prev => [...prev, { id: newTaskId, text: newTaskText }]);
    setNewTaskText('');
  };

  const handleDeleteTask = (taskId) => setTasks(prev => prev.filter(t => t.id !== taskId));

  return (
    <div className="todo-container">
      <h1>Dynamic Rendering System</h1>

      <div className="input-area">
        <input
          type="text"
          placeholder="Enter a new task..."
          value={newTaskText}
          onChange={handleInputChange}
          onKeyPress={(e) => { if (e.key === 'Enter') handleAddTask(); }}
        />
        <button onClick={handleAddTask}>Add Task</button>
      </div>

      <ul className="task-list">
        {tasks.map(task => (
          <li key={task.id} className="task-item">
            <span>{task.text}</span>
            <button className="delete-button" onClick={() => handleDeleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>

      {tasks.length === 0 && <p className="empty-message">Your list is clear!</p>}
    </div>
  );
}

export default TodoList;

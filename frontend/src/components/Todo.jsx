import React, { useEffect, useState } from 'react';
import api from '../api.js';
import AddTodoForm from './AddTodoForm';

const ToDoList = () => {
  const [todos, setTodos] = useState([]);

  const fetchTodos = async () => {
    try {
      const response = await api.get('/todos');
      setTodos(response.data.todos || []);
    } catch (error) {
      console.error('Error fetching todos', error);
    }
  };

  const addTodo = async (todoName) => {
    try {
      await api.post('/todos', { name: todoName });
      // Refresh the list after adding a todo
      fetchTodos();
    } catch (error) {
      console.error('Error adding todo', error);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div>
      <h2>Todo List</h2>
      <ul>
        {todos.map((todo, index) => (
          <li key={todo.id ?? index}>{todo.name}</li>
        ))}
      </ul>
      <AddTodoForm addTodo={addTodo} />
    </div>
  );
};

export default ToDoList;

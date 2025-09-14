import React, { useState } from 'react';

const AddTodoForm = ({ addTodo }) => {
  const [todoName, setTodoName] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (todoName.trim()) {
      addTodo(todoName.trim());
      setTodoName('');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={todoName}
        onChange={(e) => setTodoName(e.target.value)}
        placeholder="Enter todo"
      />
      <button type="submit">Add Todo</button>
    </form>
  );
};

export default AddTodoForm;

import React from 'react';
import './App.css';
import ToDoList from './components/Todo';

const App = () => {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Todo App</h1>
      </header>
      <main>
        <ToDoList />
      </main>
    </div>
  );
};

export default App;

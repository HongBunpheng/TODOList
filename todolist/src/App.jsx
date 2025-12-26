import React, { useState, useEffect } from "react";
import TodoList from "./components/TodoList.jsx";
import TodoInput from "./components/Todoinput.jsx";
import "./App.css";

function App() {
  const [todos, setTodos] = useState(() => {
    const storedTodos = localStorage.getItem("todos");
    return storedTodos
      ? JSON.parse(storedTodos)
      : [
          { id: 1, text: "Learn React", completed: false },
          { id: 2, text: "Build a Todo App", completed: false },
        ];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    const newTodo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const [todosFilter, setFilter] = useState("all");

  const filteredTodos = todos.filter((todo) => {
    if (todosFilter === "pending") return !todo.completed;
    if (todosFilter === "completed") return todo.completed;
    return true;
  });

  return (
    <div className="App">
      <h1>My Todo App</h1>

      <TodoInput addTodo={addTodo} />

      <button
        style={{
          backgroundColor: todosFilter === "all" ? "salmon" : "",
          color: todosFilter === "all" ? "white" : "",
        }}
        onClick={() => setFilter("all")}
      >
        All
      </button>

      <button
        style={{
          backgroundColor: todosFilter === "pending" ? "salmon" : "",
          color: todosFilter === "pending" ? "white" : "",
        }}
        onClick={() => setFilter("pending")}
      >
        Pending
      </button>

      <button
        style={{
          backgroundColor: todosFilter === "completed" ? "salmon" : "",
          color: todosFilter === "completed" ? "white" : "",
        }}
        onClick={() => setFilter("completed")}
      >
        Completed
      </button>

      <TodoList
        todos={filteredTodos}
        deleteTodo={deleteTodo}
        toggleTodo={toggleTodo}
      />
    </div>
  );
}

export default App;

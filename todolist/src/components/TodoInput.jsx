import React, { useState } from "react";

const TodoInput = ({ addTodo }) => {
  const [todo, setTodo] = useState("");

  return (
    <div>
      <input
        type="text"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
      />
      <button
        disabled={!todo.length}
        onClick={() => {
          addTodo(todo), setTodo("");
        }}
      >
        Add
      </button>
    </div>
  );
};

export default TodoInput;

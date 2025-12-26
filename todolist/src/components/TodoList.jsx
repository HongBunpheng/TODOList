import React from "react";
import TodoItem from "./TodoItem.jsx";

const TodoList = ({ todos, deleteTodo, toggleTodo }) => {
  const renderItems = () => {
    return (
      <div>
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onDelete={deleteTodo}
            onToggle={toggleTodo}
          />
        ))}
      </div>
    );
  };

  return <div>{renderItems()}</div>;
};

export default TodoList;

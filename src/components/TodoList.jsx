
import React from "react";
import TodoItem from "./TodoItem";

export default function TodoList({ todos, toggleComplete, deleteTodo, editTodo }) {
  if (todos.length === 0) {
    return (
      <div className="w-full min-h-[120px] grid place-items-center rounded-2xl bg-gray-800/40 border border-gray-700">
        <p className="text-gray-400">No tasks yet. Add one!</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleComplete={toggleComplete}
          deleteTodo={deleteTodo}
          editTodo={editTodo}
        />
      ))}
    </div>
  );
}


import React, { useState } from "react";

export default function TodoForm({ addTodo }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text.trim());
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-2 w-full">
      <input
        type="text"
        className="flex-1 p-3 rounded-2xl bg-gray-800 text-white outline-none focus:ring-2 ring-blue-600 transition"
        placeholder="Add a new task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button className="px-5 py-3 bg-blue-600 hover:bg-blue-700 rounded-2xl font-medium">
        Add
      </button>
    </form>
  );
}

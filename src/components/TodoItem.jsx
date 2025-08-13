
import React, { useState } from "react";
import { motion } from "framer-motion";

export default function TodoItem({ todo, toggleComplete, deleteTodo, editTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  const handleEdit = () => {
    if (isEditing && newText.trim()) {
      editTodo(todo.id, newText.trim());
    }
    setIsEditing(!isEditing);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="flex items-center justify-between bg-gray-800 p-4 rounded-2xl mb-3 shadow"
    >
      {isEditing ? (
        <input
          className="flex-1 bg-gray-700 text-white p-2 rounded-xl"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
        />
      ) : (
        <span
          onClick={() => toggleComplete(todo.id)}
          className={`flex-1 cursor-pointer select-none ${todo.completed ? "line-through text-gray-500" : ""}`}
          title="Toggle complete"
        >
          {todo.text}
        </span>
      )}

      <div className="flex gap-2 ml-3">
        <button
          onClick={handleEdit}
          className="bg-yellow-500 hover:bg-yellow-600 px-3 py-2 rounded-xl text-sm"
        >
          {isEditing ? "Save" : "Edit"}
        </button>
        <button
          onClick={() => deleteTodo(todo.id)}
          className="bg-red-600 hover:bg-red-700 px-3 py-2 rounded-xl text-sm"
        >
          Delete
        </button>
      </div>
    </motion.div>
  );
}

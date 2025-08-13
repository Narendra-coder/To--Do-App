
import React, { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

export default function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState("all"); // all | active | completed
  const [query, setQuery] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    setTodos([...todos, { id: Date.now(), text, completed: false, createdAt: Date.now() }]);
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const editTodo = (id, newText) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };

  const clearCompleted = () => {
    setTodos(todos.filter(t => !t.completed));
  };

  const filtered = todos
    .filter(t => {
      if (filter === "active") return !t.completed;
      if (filter === "completed") return t.completed;
      return true;
    })
    .filter(t => t.text.toLowerCase().includes(query.toLowerCase()));

  const remaining = todos.filter(t => !t.completed).length;

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-6">
      <h1 className="text-4xl font-bold mb-6">📝 My To-Do App</h1>

      <div className="w-full max-w-xl space-y-4">
        <TodoForm addTodo={addTodo} />

        <div className="flex flex-wrap items-center gap-2 justify-between bg-gray-800/60 rounded-2xl p-3">
          <div className="flex gap-2">
            <button onClick={() => setFilter('all')} className={`px-3 py-1 rounded-2xl ${filter==='all'?'bg-blue-600':'bg-gray-700 hover:bg-gray-600'}`}>All</button>
            <button onClick={() => setFilter('active')} className={`px-3 py-1 rounded-2xl ${filter==='active'?'bg-blue-600':'bg-gray-700 hover:bg-gray-600'}`}>Active</button>
            <button onClick={() => setFilter('completed')} className={`px-3 py-1 rounded-2xl ${filter==='completed'?'bg-blue-600':'bg-gray-700 hover:bg-gray-600'}`}>Completed</button>
          </div>

          <input
            placeholder="Search tasks..."
            className="px-3 py-2 rounded-xl bg-gray-800 outline-none flex-1 min-w-[180px]"
            value={query}
            onChange={(e)=>setQuery(e.target.value)}
          />

          <button onClick={clearCompleted} className="px-3 py-2 rounded-xl bg-red-600 hover:bg-red-700">
            Clear Completed
          </button>
        </div>

        <TodoList
          todos={filtered}
          toggleComplete={toggleComplete}
          deleteTodo={deleteTodo}
          editTodo={editTodo}
        />

        <p className="text-sm text-gray-400 text-center">{remaining} task(s) remaining</p>
      </div>
    </div>
  );
}

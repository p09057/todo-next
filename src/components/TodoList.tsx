"use client";

import { useState } from "react";
import { useTodos } from "@/hooks/useTodos";
import { TodoItem } from "./TodoItem";

export function TodoList() {
  const { todos, isLoaded, addTodo, toggleTodo, deleteTodo } = useTodos();
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      addTodo(inputValue.trim());
      setInputValue("");
    }
  };

  const completedCount = todos.filter((t) => t.completed).length;

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-gray-500">読み込み中...</div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6">
        <h1 className="text-2xl font-bold text-white text-center">TODO App</h1>
      </div>

      <form onSubmit={handleSubmit} className="p-4 border-b border-gray-200">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="新しいタスクを入力..."
            className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-500 transition-colors text-gray-900 placeholder-gray-400 bg-white"
          />
          <button
            type="submit"
            className="px-6 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors font-medium"
          >
            追加
          </button>
        </div>
      </form>

      <ul className="max-h-96 overflow-y-auto">
        {todos.length === 0 ? (
          <li className="p-8 text-center text-gray-400">
            タスクがありません
          </li>
        ) : (
          todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))
        )}
      </ul>

      <div className="p-4 bg-gray-50 text-center text-gray-600 text-sm">
        {completedCount}/{todos.length} 件完了
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";

type Todo = {
  id: string;
  text: string;
  completed: boolean;
};

type Filter = "all" | "active" | "completed";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const addTodo = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setTodos((prev) => [
      { id: crypto.randomUUID(), text: trimmed, completed: false },
      ...prev,
    ]);
    setInput("");
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.nativeEvent.isComposing) addTodo();
  };

  const filtered = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  const filterLabels: { key: Filter; label: string }[] = [
    { key: "all", label: "すべて" },
    { key: "active", label: "未完了" },
    { key: "completed", label: "完了済み" },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-indigo-50 flex items-start justify-center px-4 pt-14 pb-20">
      <div className="w-full max-w-lg">

        {/* ヘッダー */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center shadow-md">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-800 tracking-tight">タスク管理</h1>
          </div>

          {/* 進捗バー */}
          {todos.length > 0 && (
            <div className="mt-4 fade-in">
              <div className="flex justify-between text-xs text-gray-400 mb-1.5">
                <span>{completedCount} / {todos.length} 完了</span>
                <span>{todos.length > 0 ? Math.round((completedCount / todos.length) * 100) : 0}%</span>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-violet-400 to-indigo-400 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${todos.length > 0 ? (completedCount / todos.length) * 100 : 0}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* 入力エリア */}
        <div className="flex gap-2 mb-6">
          <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-white rounded-2xl border border-gray-100 shadow-sm focus-within:shadow-md focus-within:border-violet-200 transition-all duration-200">
            <svg className="w-4 h-4 text-gray-300 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="新しいタスクを追加..."
              className="flex-1 text-sm text-gray-700 placeholder-gray-300 bg-transparent focus:outline-none"
            />
          </div>
          <button
            onClick={addTodo}
            disabled={!input.trim()}
            className="px-5 py-3 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-500 text-white text-sm font-semibold hover:from-violet-600 hover:to-indigo-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 shadow-md hover:shadow-lg active:scale-95"
          >
            追加
          </button>
        </div>

        {/* フィルター */}
        {todos.length > 0 && (
          <div className="flex gap-1 mb-4 p-1 bg-gray-100/80 rounded-2xl fade-in">
            {filterLabels.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all duration-200 ${
                  filter === key
                    ? "bg-white text-violet-600 shadow-sm"
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        {/* タスクリスト */}
        <ul className="space-y-2.5">
          {filtered.length === 0 && (
            <li className="text-center py-16 fade-in">
              <div className="text-4xl mb-3">
                {filter === "completed" ? "🎯" : filter === "active" ? "✨" : "📝"}
              </div>
              <p className="text-sm text-gray-300 font-medium">
                {filter === "completed"
                  ? "完了済みのタスクはありません"
                  : filter === "active"
                  ? "未完了のタスクはありません"
                  : "タスクを追加してみましょう"}
              </p>
            </li>
          )}
          {filtered.map((todo) => (
            <li
              key={todo.id}
              className={`task-item flex items-center gap-3 px-4 py-3.5 bg-white rounded-2xl border shadow-sm hover:shadow-md group transition-all duration-200 ${
                todo.completed ? "border-gray-50 opacity-60" : "border-gray-100 hover:border-violet-100"
              }`}
            >
              {/* チェックボックス */}
              <button
                onClick={() => toggleTodo(todo.id)}
                className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                  todo.completed
                    ? "bg-gradient-to-br from-violet-400 to-indigo-400 border-transparent shadow-sm"
                    : "border-gray-200 hover:border-violet-300"
                }`}
                aria-label={todo.completed ? "未完了にする" : "完了にする"}
              >
                {todo.completed && (
                  <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>

              {/* テキスト */}
              <span className={`flex-1 text-sm leading-relaxed ${
                todo.completed ? "line-through text-gray-300" : "text-gray-700"
              }`}>
                {todo.text}
              </span>

              {/* 削除ボタン */}
              <button
                onClick={() => deleteTodo(todo.id)}
                className="flex-shrink-0 opacity-0 group-hover:opacity-100 w-6 h-6 flex items-center justify-center rounded-lg text-gray-200 hover:text-rose-400 hover:bg-rose-50 transition-all duration-150"
                aria-label="削除"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </li>
          ))}
        </ul>

        {/* 完了済み一括削除 */}
        {todos.some((t) => t.completed) && (
          <div className="mt-5 text-center fade-in">
            <button
              onClick={() => setTodos((prev) => prev.filter((t) => !t.completed))}
              className="text-xs text-gray-300 hover:text-rose-400 transition-colors duration-150 font-medium"
            >
              完了済みをすべて削除
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

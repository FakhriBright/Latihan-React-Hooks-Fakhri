import { useReducer, useState } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [...state, { id: Date.now(), text: action.text, done: false }];
    case "TOGGLE":
      return state.map(todo =>
        todo.id === action.id ? { ...todo, done: !todo.done } : todo
      );
    case "DELETE":
      return state.filter(todo => todo.id !== action.id);
    default:
      return state;
  }
}

export default function TodoReducer() {
  const [todos, dispatch] = useReducer(reducer, []);
  const [text, setText] = useState("");

  return (
    <div>
      <h2>Todo List (useReducer)</h2>
      <input value={text} onChange={e => setText(e.target.value)} />
      <button onClick={() => { dispatch({ type: "ADD", text }); setText(""); }}>
        Tambah
      </button>
      <ul>
        {todos.map(t => (
          <li key={t.id}>
            <span style={{ textDecoration: t.done ? "line-through" : "" }}>
              {t.text}
            </span>
            <button onClick={() => dispatch({ type: "TOGGLE", id: t.id })}>
              Selesai
            </button>
            <button onClick={() => dispatch({ type: "DELETE", id: t.id })}>
              Hapus
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

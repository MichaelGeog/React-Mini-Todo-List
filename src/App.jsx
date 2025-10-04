import "./App.css";
import { useState } from "react";

const initialState = [
  { id: 1, title: "delectus aut autem", completed: false },
  { id: 2, title: "quis ut nam facilis et officia qui", completed: false },
  { id: 3, title: "fugiat veniam minus", completed: true }
];

function App() {
  const [todos, setTodos] = useState(initialState);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [newTodo, setNewTodo] = useState("");

  // toggle completed
  const toggleTodo = (id) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updatedTodos);
  };

  // delete todo
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // start editing
  const startEdit = (id, currentTitle) => {
    setEditingId(id);
    setEditText(currentTitle);
  };

  // save edit
  const saveEdit = (id) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, title: editText } : todo
    );
    setTodos(updatedTodos);
    setEditingId(null);
    setEditText("");
  };

  // add new todo
  const addTodo = () => {
    if (newTodo.trim() === "") return; // ignore empty input
    const newItem = {
      id: Date.now(), // unique id
      title: newTodo,
      completed: false,
    };
    setTodos([newItem, ...todos]); // add to TOP of list
    setNewTodo("");
  };

  return (
    <div className="App">
      <h1>Todo List</h1>

      {/* Add todo input */}
      <input
        type="text"
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") addTodo();
        }}
        placeholder="Add a new todo"
      />
      <button onClick={addTodo} className="add-btn">Add</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id} className={todo.completed ? "completed" : ""}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />

            {editingId === todo.id ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button onClick={() => saveEdit(todo.id)} className="save-btn">
                  Save
                </button>
              </>
            ) : (
              <>
                <span>{todo.title}</span>
                <div>
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    disabled={!todo.completed}
                    className="delete-btn"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => startEdit(todo.id, todo.title)}
                    className="edit-btn"
                  >
                    Edit
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

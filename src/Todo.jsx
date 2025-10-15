import { useEffect, useState } from "react";
import TodoItem from "./components/TodoItem";

const Todo = () => {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [searchVal, setSearchVal] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [hasError, setHasError] = useState(false);
  const [activeTab, setActiveTab] = useState("all"); 

  // set starting todo from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("todos");
    if (stored) setTodos(JSON.parse(stored));
  }, []);

  // save todos in localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // search with debounce 
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchVal);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchVal]);

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) {
      setHasError(true);
      return;
    }
    const newTodo = { id: Date.now(), title: inputValue, completed: false };
    setTodos([...todos, newTodo]);
    setInputValue("");
    setHasError(false);
  };

  const handleDeleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleToggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleSearch = (e) => setSearchVal(e.target.value);

  const filteredTodos = todos
    .filter((todo) =>
      todo.title.toLowerCase().includes(debouncedSearch.toLowerCase())
    )
    .filter((todo) => {
      if (activeTab === "pending") return !todo.completed;
      if (activeTab === "completed") return todo.completed;
      return true; 
    });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-600 to-indigo-500 py-6 px-4">
      <div className="max-w-3xl mx-auto">

        <h1 className="text-4xl font-bold mb-8 text-center text-gray-50">
          My Todo List
        </h1>

        {/* Todo form */}
        <div className="bg-white rounded shadow p-6 mb-2">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Add New Todo
          </h2>
          <div className="flex gap-3">
            <input
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                if (hasError) setHasError(false);
              }}
              onKeyDown={(e) => e.key === "Enter" && handleAddTodo(e)}
              placeholder="Enter todo here for add.."
              className={`flex-1 border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                ${
                  hasError
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300"
                }`}
            />
            <button
              onClick={handleAddTodo}
              className="px-6 py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
            >
              Add
            </button>
          </div>
          {hasError && (
            <p className="text-red-500 mt-2 text-sm">
              Please enter a todo before adding!
            </p>
          )}
        </div>

        {/* search inputs  */}
        <div className="bg-white rounded shadow p-6 mb-2">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Search Todos
          </h2>
          <input
            value={searchVal}
            onChange={handleSearch}
            placeholder="Search your todos..."
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {searchVal && (
            <p className="text-sm text-gray-500 mt-2">
              Found {filteredTodos.length} result
              {filteredTodos.length !== 1 ? "s" : ""}
            </p>
          )}
        </div>

        {/* all todo here */}
        <div className="bg-white rounded-md shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Your Todos ({filteredTodos.length})
          </h2>
          {/* tabs for see like based on status  */}
          <div className="flex gap-2 mb-4">
            {["all", "pending", "completed"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 capitalize rounded-lg font-medium transition-colors 
              ${
                activeTab === tab
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {filteredTodos.length > 0 ? (
            <>
              <div className="space-y-2">
                {filteredTodos.map((todo) => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onDelete={handleDeleteTodo}
                    onToggleComplete={handleToggleComplete}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">
                {searchVal
                  ? "No todo match your search."
                  : activeTab === "pending"
                  ? "No pending todos."
                  : activeTab === "completed"
                  ? "No complete todos."
                  : "No todo. Add to see todo."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Todo;

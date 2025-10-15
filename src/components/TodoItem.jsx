import { useState } from "react";
import ConfirmDeleteModal from "./ConfirmDeleteModal";

const TodoItem = ({ todo, onDelete, onToggleComplete }) => {
  const [showModal, setShowModal] = useState(false);

  const handleDeleteClick = () => setShowModal(true);

  const handleConfirm = () => {
    onDelete(todo.id);
    setShowModal(false);
  };

  const handleCancel = () => setShowModal(false);

  const handleCheckboxChange = () => {
    onToggleComplete(todo.id);
  };

  return (
    <>
      <div className="flex justify-between items-center p-4 mb-3 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
        <label className="flex items-center gap-3 flex-1">
          <input
            type="checkbox"
            checked={todo.completed || false}
            onChange={handleCheckboxChange}
            className="w-5 h-5"
          />
          <span className={`text-gray-800 ${todo.completed ? "line-through text-gray-400" : ""}`}>
            {todo.title}
          </span>
        </label>
        <button
          onClick={handleDeleteClick}
          className="px-4 py-2 rounded-md text-red-600 hover:bg-red-50 transition-colors font-medium"
        >
          Delete
        </button>
      </div>

      {/* Use your ConfirmDeleteModal component */}
      <ConfirmDeleteModal
        show={showModal}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    </>
  );
};

export default TodoItem;

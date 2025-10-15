
const ConfirmDeleteModal = ({ show, onConfirm, onCancel }) => {
  if (!show) {
    return null;
  }

  return (
    <section className="inset-0 flex items-center absolute bg-gray-400/80 justify-center">
      <div className="modal-content w-md mx-auto bg-gray-200 p-6 rounded-xl space-y-5">
        <h3 className="text-2xl font-semibold text-center">Confirmation</h3>
        <p>Are you sure you want to delete this item?</p>
        <div className="modal-actions flex justify-between gap-2">
          <button className="w-full bg-gray-100 text-black hover:bg-white transition-all p-2 rounded" onClick={onCancel}>Cancel</button>
          <button className="w-full bg-red-400 text-white hover:bg-red-500 transition-all p-2 rounded" onClick={onConfirm}>Confirm</button>
        </div>
      </div>
    </section>
  );
};

export default ConfirmDeleteModal;

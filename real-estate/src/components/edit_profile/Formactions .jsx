import { FaSave, FaTimes, FaTrash } from "react-icons/fa";

const FormActions = ({ onSave, onCancel, onDelete }) => {
  return (
    <div className="flex flex-wrap justify-center gap-4 py-6">
      <button
        onClick={onSave}
        className="flex items-center gap-2 bg-[#2ec4a9] hover:bg-[#26a891] text-white font-semibold px-6 py-2.5 rounded-full transition-all shadow-sm"
      >
        <FaSave className="text-sm" />
        Save Changes
      </button>

      <button
        onClick={onCancel}
        className="flex items-center gap-2 border border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold px-6 py-2.5 rounded-full transition-all"
      >
        <FaTimes className="text-sm" />
        Cancel
      </button>

      <button
        onClick={onDelete}
        className="flex items-center gap-2 border border-red-300 text-red-500 hover:bg-red-50 font-semibold px-6 py-2.5 rounded-full transition-all"
      >
        <FaTrash className="text-sm" />
        Delete Account
      </button>
    </div>
  );
};

export default FormActions;
import { useState, useEffect } from "react";
import { X, Save } from "lucide-react";

const UserEditModal = ({ user, onClose, onSave }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    role: "user",
  });

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name,
        email: user.email,
        phone: user.phone,
        city: user.city,
        role: user.role,
      });
    }
  }, [user]);

  if (!user) return null;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...user, ...form });
    onClose();
  };

  const inputClass =
    "w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#10AC84] focus:ring-1 focus:ring-[#10AC84] transition-colors bg-white";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div
        className="bg-white rounded-2xl shadow-xl w-full max-w-md mx-4"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div>
            <h3 className="text-base font-bold text-gray-800">Edit User</h3>
            <p className="text-xs text-gray-400 mt-0.5">Update user details and role</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">Full Name</label>
              <input name="name" value={form.name} onChange={handleChange} required placeholder="Full name" className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">City</label>
              <input name="city" value={form.city} onChange={handleChange} required placeholder="City" className={inputClass} />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Email</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="Email" className={inputClass} />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Phone</label>
            <input name="phone" value={form.phone} onChange={handleChange} required placeholder="Phone" className={inputClass} />
          </div>

          {/* Role Picker */}
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-2">Role</label>
            <div className="flex gap-3">
              {["user", "admin"].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setForm({ ...form, role: r })}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-colors duration-150 capitalize ${
                    form.role === r
                      ? "bg-[#10AC841A] text-[#10AC84] border-[#10AC84]/30"
                      : "bg-gray-50 text-gray-500 border-gray-200 hover:border-gray-300"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </form>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="text-sm font-semibold text-gray-500 px-4 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="inline-flex items-center gap-2 bg-[#1DD1A11A] text-[#1DD1A1] border border-[#1DD1A1]/20 text-sm font-semibold px-5 py-2 rounded-xl hover:bg-[#1DD1A1] hover:text-white transition-colors duration-150"
          >
            <Save size={14} />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserEditModal;
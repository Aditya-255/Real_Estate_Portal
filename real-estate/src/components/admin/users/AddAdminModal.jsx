import { useState } from "react";
import { X, UserPlus } from "lucide-react";

const emptyForm = { name: "", email: "", phone: "", city: "", role: "admin" };

const AddAdminModal = ({ onClose, onAdd }) => {
    const [form, setForm] = useState(emptyForm);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
        setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const validate = () => {
        const nextErrors = {};

        if (!form.name.trim()) nextErrors.name = "Full name is required.";
        if (!form.city.trim()) nextErrors.city = "City is required.";

        if (!form.email.trim()) {
            nextErrors.email = "Email is required.";
        } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
            nextErrors.email = "Please enter a valid email address.";
        }

        if (!form.phone.trim()) {
            nextErrors.phone = "Phone number is required.";
        } else if (!/^\d{10}$/.test(form.phone.trim())) {
            nextErrors.phone = "Phone number must be 10 digits.";
        }

        return nextErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const nextErrors = validate();
        setErrors(nextErrors);

        if (Object.keys(nextErrors).length > 0) {
            return;
        }

        onAdd({
            ...form,
            id: Date.now(),
            registered: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
            propertiesForSale: 0,
            propertiesForRent: 0,
        });
        onClose();
    };

    const inputClass =
        "w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#10AC84] focus:ring-1 focus:ring-[#10AC84] transition-colors bg-white";
    const getInputClass = (fieldName) =>
        `${inputClass} ${errors[fieldName] ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div
                className="bg-white rounded-2xl shadow-xl w-full max-w-md mx-4"
                style={{ fontFamily: "'Poppins', sans-serif" }}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
                    <div>
                        <h3 className="text-base font-bold text-gray-800">Add New Admin</h3>
                        <p className="text-xs text-gray-400 mt-0.5">Create a new admin account</p>
                    </div>
                    <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors">
                        <X size={18} />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Full Name <span className="text-red-400">*</span></label>
                            <input name="name" value={form.name} onChange={handleChange} placeholder="Full name" className={getInputClass("name")} />
                            {errors.name ? <p className="text-xs text-red-600 mt-1">{errors.name}</p> : null}
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-600 mb-1.5">City <span className="text-red-400">*</span></label>
                            <input name="city" value={form.city} onChange={handleChange} placeholder="City" className={getInputClass("city")} />
                            {errors.city ? <p className="text-xs text-red-600 mt-1">{errors.city}</p> : null}
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1.5">Email <span className="text-red-400">*</span></label>
                        <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="admin@example.com" className={getInputClass("email")} />
                        {errors.email ? <p className="text-xs text-red-600 mt-1">{errors.email}</p> : null}
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1.5">Phone <span className="text-red-400">*</span></label>
                        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone number" className={getInputClass("phone")} />
                        {errors.phone ? <p className="text-xs text-red-600 mt-1">{errors.phone}</p> : null}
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
                                    className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-colors duration-150 capitalize ${form.role === r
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
                    <button type="button" onClick={onClose} className="text-sm font-semibold text-gray-500 px-4 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors">
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        className="inline-flex items-center gap-2 bg-[#10AC84] text-white text-sm font-semibold px-5 py-2 rounded-xl hover:bg-[#0e9b75] transition-colors duration-150"
                    >
                        <UserPlus size={14} />
                        Add Admin
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddAdminModal;
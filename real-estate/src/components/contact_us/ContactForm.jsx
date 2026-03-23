import { useState } from "react";
import { Send } from "lucide-react";


const subjects = [
  "General Inquiry",
  "Property Buying",
  "Property Selling",
  "Property Rental",
  "Investment Advice",
  "Other",
];

const ContactForm = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent! We'll get back to you shortly.");
  };

  const inputClass =
    "w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#10AC84] focus:ring-1 focus:ring-[#10AC84] transition-colors bg-white";

  return (
    <div
      className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <h2
        className="text-2xl font-bold text-gray-800 mb-1"
        style={{ fontFamily: "'Merriweather', serif" }}
      >
        Send us a Message
      </h2>
      <p className="text-sm text-gray-500 mb-6">
        Fill out the form below and we'll get in touch with you shortly
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              First Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="firstName"
              placeholder="Aditya"
              value={form.firstName}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Last Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="lastName"
              placeholder="Dodiya"
              value={form.lastName}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              placeholder="aditya@example.com"
              value={form.email}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              placeholder="9876543210"
              value={form.phone}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Subject <span className="text-red-500">*</span>
          </label>
          <select
            name="subject"
            value={form.subject}
            onChange={handleChange}
            required
            className={`${inputClass} appearance-none cursor-pointer`}
          >
            <option value="" disabled>
              Select a subject
            </option>
            {subjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Message <span className="text-red-500">*</span>
          </label>
          <textarea
            name="message"
            placeholder="Tell us more about your inquiry..."
            value={form.message}
            onChange={handleChange}
            required
            rows={5}
            className={`${inputClass} resize-none`}
          />
        </div>

        <button
          type="submit"
          className="flex items-center gap-2 bg-[#1DD1A11A] text-[#10AC84] border border-[#10AC84] font-semibold px-6 py-3 rounded-lg hover:bg-[#10AC84] hover:text-white transition-colors duration-200 text-sm"
        >
          <Send size={16} />
          Send Message
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
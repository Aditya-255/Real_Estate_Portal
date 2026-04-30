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
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.firstName.trim()) {
      nextErrors.firstName = "First name is required.";
    }

    if (!form.lastName.trim()) {
      nextErrors.lastName = "Last name is required.";
    }

    if (!form.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (form.phone.trim() && !/^\d{10}$/.test(form.phone.trim())) {
      nextErrors.phone = "Phone number must be 10 digits.";
    }

    if (!form.subject) {
      nextErrors.subject = "Please select a subject.";
    }

    if (!form.message.trim()) {
      nextErrors.message = "Message is required.";
    } else if (form.message.trim().length < 10) {
      nextErrors.message = "Message must be at least 10 characters.";
    }

    return nextErrors;
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const nextErrors = validate();
  setErrors(nextErrors);

  if (Object.keys(nextErrors).length > 0) return;

  try {
    // 🔥 SEND DATA TO BACKEND
    const response = await fetch("http://localhost:5000/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await response.json();

    console.log("Response:", data);

    alert("✅ Message sent successfully! We'll get back to you soon.");

    // ✅ CLEAR FORM
    setForm({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });

  } catch (err) {
    console.error("Error:", err);
    alert("Error saving message");
  }
};

  const inputClass =
    "w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#10AC84] focus:ring-1 focus:ring-[#10AC84] transition-colors bg-white";
  const getInputClass = (fieldName) =>
    `${inputClass} ${errors[fieldName] ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`;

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

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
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
              className={getInputClass("firstName")}
            />
            {errors.firstName ? <p className="text-xs text-red-600 mt-1">{errors.firstName}</p> : null}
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
              className={getInputClass("lastName")}
            />
            {errors.lastName ? <p className="text-xs text-red-600 mt-1">{errors.lastName}</p> : null}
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
              className={getInputClass("email")}
            />
            {errors.email ? <p className="text-xs text-red-600 mt-1">{errors.email}</p> : null}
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
              className={getInputClass("phone")}
            />
            {errors.phone ? <p className="text-xs text-red-600 mt-1">{errors.phone}</p> : null}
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
            className={`${getInputClass("subject")} appearance-none cursor-pointer`}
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
          {errors.subject ? <p className="text-xs text-red-600 mt-1">{errors.subject}</p> : null}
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
            rows={5}
            className={`${getInputClass("message")} resize-none`}
          />
          {errors.message ? <p className="text-xs text-red-600 mt-1">{errors.message}</p> : null}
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
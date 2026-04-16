import { Mail, Lock, User2 } from "lucide-react";
import AuthLayout from "../components/auth/AuthLayout";
import InputField from "../components/auth/InputField";
import PrimaryButton from "../components/auth/PrimaryButton";
import { useState } from "react";
import { useNavigate } from 'react-router-dom';
export default function SignUpPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});

  const normalizeRole = (roleValue) =>
    (roleValue || "user").toString().trim().toLowerCase();

  const validate = () => {
    const nextErrors = {};

    if (!formData.fullName.trim()) {
      nextErrors.fullName = "Full name is required.";
    } else if (formData.fullName.trim().length < 3) {
      nextErrors.fullName = "Full name must be at least 3 characters.";
    }

    if (!formData.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!formData.password.trim()) {
      nextErrors.password = "Password is required.";
    } else if (formData.password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters.";
    }

    if (!formData.confirmPassword.trim()) {
      nextErrors.confirmPassword = "Please confirm your password.";
    } else if (formData.confirmPassword !== formData.password) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (event) => {
  event.preventDefault();

  const nextErrors = validate();
  setErrors(nextErrors);

  if (Object.keys(nextErrors).length > 0) return;

  try {
    console.log("🔥 Signup button clicked");

    const response = await fetch("http://localhost:5000/api/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        full_name: formData.fullName, // ✅ IMPORTANT mapping
        email: formData.email,
        password: formData.password,
      }),
    });

    const data = await response.json();

    console.log("Signup Response:", data);

    if (!response.ok) {
      setErrors({ general: data.message || "Signup failed" });
      return;
    }

    // ✅ SAVE LOGIN STATE
      const normalizedRole = normalizeRole(data?.user?.role);
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("user", JSON.stringify({ ...data.user, role: normalizedRole }));
      localStorage.setItem("role", normalizedRole);

      // optional token (if backend sends)
      localStorage.setItem("token", data.token);

      // alert
      alert("Account created successfully!");

      const userRole = normalizedRole;
      const redirectPath = userRole === "admin" ? "/admin-dashboard" : "/";

      // reload so navbar updates and land on role-specific panel
      window.location.href = redirectPath;

  } catch (err) {
    console.error("Signup Error:", err);
    setErrors({ general: "Server error. Please try again." });
  }
};
  return (

    <AuthLayout
      imageUrl="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800"
      imageAlt="Modern apartment building"
    >
      {/* Heading */}
      <h1 className="text-3xl font-bold text-gray-900 mb-1" style={{ fontFamily: "Merriweather, serif" }}>
        Create an Account
      </h1>
      <p className="text-sm text-gray-500 mb-8 font-[Poppins]">
        Join thousands of buyers and sellers on our platform
      </p>

      <form onSubmit={handleSubmit} noValidate>
        {/* Fields */}
        <div className="flex flex-col gap-4 mb-6">
          <InputField
            icon={<User2 size={18} />}
            placeholder="Enter your full name"
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            error={errors.fullName}
          />
          <InputField
            icon={<Mail size={18} />}
            placeholder="Enter your email address"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
          />
          <InputField
            icon={<Lock size={18} />}
            placeholder="Enter your password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
          />
          <InputField
            icon={<Lock size={18} />}
            placeholder="Confirm your password"
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
          />
        </div>

        {/* Create Account Button */}
        <PrimaryButton label="Create Account" type="submit" />
      </form>

      {errors.general && (
  <p className="text-red-500 text-sm text-center mb-3">
    {errors.general}
  </p>
)}

      {/* Login Link */}
      <p className="text-center text-sm text-gray-500 mt-5 font-[Poppins]">
        Already have an account?{" "}
        <button
          onClick={() => navigate('/login')}
          className="font-semibold hover:underline"
          style={{ color: "#10AC84" }}
        >
          Login
        </button>
      </p>
    </AuthLayout>
  );
}
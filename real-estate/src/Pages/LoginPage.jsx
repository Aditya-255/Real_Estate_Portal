import { Mail, Lock } from "lucide-react";
import AuthLayout from "../components/auth/AuthLayout";
import InputField from "../components/auth/InputField";
import PrimaryButton from "../components/auth/PrimaryButton";
import { useState } from "react";
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {

  
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  const normalizeRole = (roleValue) =>
    (roleValue || "user").toString().trim().toLowerCase();

  const validate = () => {
    const nextErrors = {};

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
    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleLogin = async (event) => {
  event.preventDefault();
  const nextErrors = validate();
  setErrors(nextErrors);
  if (Object.keys(nextErrors).length > 0) return;

  try {
    const response = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: formData.email,
        password: formData.password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      setErrors({ general: data.message });
      return;
    }

    // Store token & user info
    // Store token & user info
      const normalizedRole = normalizeRole(data?.user?.role);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify({ ...data.user, role: normalizedRole }));
      localStorage.setItem("role", normalizedRole);
      localStorage.setItem("isLoggedIn", "true"); // ✅ ADD THIS LINE

      alert(`Welcome back, ${data.user.full_name}!`);

      const userRole = normalizedRole;
      const redirectPath = userRole === "admin" ? "/admin-dashboard" : "/";

      // refresh page to update navbar and land on role-specific panel
      window.location.href = redirectPath;

  // eslint-disable-next-line no-unused-vars
  } catch (err) { 
    setErrors({ general: "Server error. Please try again." });
  }
};

  return (
    <AuthLayout
      imageUrl="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800"
      imageAlt="Luxury building entrance"
    >
      {/* Heading */}
      <h1 className="text-3xl font-bold text-gray-900 mb-1" style={{ fontFamily: "Merriweather, serif" }}>
        Welcome Back
      </h1>
      <p className="text-sm text-gray-500 mb-8 font-[Poppins]">
        Login to your account to continue
      </p>

      <form onSubmit={handleLogin} noValidate>
        {/* Fields */}
        <div className="flex flex-col gap-4 mb-3">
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
        </div>

        {/* Forgot Password */}
        <div className="text-right mb-6">
          <button
            type="button"
            onClick={() => navigate('/forgot-password')}
            className="text-sm font-[Poppins] hover:underline"
            style={{ color: "#10AC84" }}
          >
            Forgot Password?
          </button>
        </div>

        {/* Login Button */}
        <PrimaryButton label="Login" type="submit" />
      </form>
      {errors.general && (
        <p className="text-red-500 text-sm text-center mb-3">{errors.general}</p>
      )}

      {/* Sign Up Link */}
      <p className="text-center text-sm text-gray-500 mt-5 font-[Poppins]">
        Don't have an account?{" "}
        <button
          onClick={() => navigate('/signup')}
          className="font-semibold hover:underline"
          style={{ color: "#10AC84" }}
        >
          Sign up for free
        </button>
      </p>
    </AuthLayout>
  );
}
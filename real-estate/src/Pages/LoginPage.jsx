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

  const handleLogin = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    localStorage.setItem('isLoggedIn', 'true');
    alert('Logged in successfully!');
    navigate('/');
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
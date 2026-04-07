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

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    alert("Account created successfully!");
    navigate("/login");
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

      {/* Login Link */}
      <p className="text-center text-sm text-gray-500 mt-5 font-[Poppins]">
        Already have an account?{" "}
        <button
          onClick={()=>navigate('/login')}
          className="font-semibold hover:underline"
          style={{ color: "#10AC84" }}
        >
          Login
        </button>
      </p>
    </AuthLayout>
  );
}
import { Mail } from "lucide-react";
import AuthLayout from "../components/auth/AuthLayout";
import InputField from "../components/auth/InputField";
import PrimaryButton from "../components/auth/PrimaryButton";
import { useNavigate } from "react-router-dom";

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  return (
    <AuthLayout
      imageUrl="https://images.unsplash.com/photo-1460317442991-0ec209397118?w=800"
      imageAlt="Glass facade building"
    >
      {/* Heading */}
      <h1 className="text-3xl font-bold text-gray-900 mb-1" style={{ fontFamily: "Merriweather, serif" }}>
        Forgot Your Password?
      </h1>
      <p className="text-sm text-gray-500 mb-8 font-[Poppins]">
        Enter your email and we'll send you a reset link.
      </p>

      {/* Email Field */}
      <div className="mb-6">
        <InputField icon={<Mail size={18} />} placeholder="Enter your registered email" type="email" />
      </div>

      {/* Send Reset Link Button */}
      <PrimaryButton label="Send Reset Link" />

      {/* Back to Login Link */}
      <p className="text-center text-sm text-gray-500 mt-5 font-[Poppins]">
        Remember your password?{" "}
        <button
          onClick={() => navigate("/login")}
          className="font-semibold hover:underline"
          style={{ color: "#10AC84" }}
        >
          Back to Login
        </button>
      </p>
    </AuthLayout>
  );
}
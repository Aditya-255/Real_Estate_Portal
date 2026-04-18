import { Mail, Lock, KeyRound } from "lucide-react";
import AuthLayout from "../components/auth/AuthLayout";
import InputField from "../components/auth/InputField";
import PrimaryButton from "../components/auth/PrimaryButton";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Step 1: Request OTP
  const handleRequestOtp = async (event) => {
    event.preventDefault();
    const trimmedEmail = email.trim();
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!trimmedEmail || !emailRegex.test(trimmedEmail)) {
      setError("Please enter a valid registered email address.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/auth/forgot-password", { email });
      alert(res.data.message || "OTP sent successfully");
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send OTP.");
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Verify OTP
  const handleVerifyOtp = async (event) => {
    event.preventDefault();
    const trimmedOtp = otp.trim();
    if (!trimmedOtp) {
      setError("Please enter the OTP.");
      return;
    }
    setError("");
    setLoading(true);
    try {
       await axios.post("http://localhost:5000/api/auth/verify-otp", { email: email.trim(), otp: trimmedOtp });
       setStep(3);
    } catch (err) {
       setError(err.response?.data?.message || "Invalid OTP.");
    } finally {
       setLoading(false);
    }
  };

  // Step 3: Reset Password
  const handleResetPassword = async (event) => {
    event.preventDefault();
    if (!newPassword.trim() || newPassword.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setError("");
    setLoading(true);
    try {
       const res = await axios.post("http://localhost:5000/api/auth/reset-password", { 
         email: email.trim(), 
         otp: otp.trim(), 
         newPassword 
       });
       alert(res.data.message || "Password updated successfully");
       navigate("/login");
    } catch (err) {
       setError(err.response?.data?.message || "Failed to reset password.");
    } finally {
       setLoading(false);
    }
  };

  return (
    <AuthLayout
      imageUrl="https://images.unsplash.com/photo-1460317442991-0ec209397118?w=800"
      imageAlt="Glass facade building"
    >
      <h1 className="text-3xl font-bold text-gray-900 mb-1" style={{ fontFamily: "Merriweather, serif" }}>
        {step === 1 && "Forgot Your Password?"}
        {step === 2 && "Verification"}
        {step === 3 && "Reset Password"}
      </h1>
      <p className="text-sm text-gray-500 mb-8 font-[Poppins]">
        {step === 1 && "Enter your email and we'll send you an OTP."}
        {step === 2 && "Enter the 6-digit OTP sent to your email."}
        {step === 3 && "Secure your account with a new password."}
      </p>

      {step === 1 && (
        <form onSubmit={handleRequestOtp} noValidate>
          <div className="mb-6">
            <InputField
              icon={<Mail size={18} />}
              placeholder="Enter your registered email"
              type="email"
              name="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(""); }}
              error={error}
            />
          </div>
          <PrimaryButton label={loading ? "Sending..." : "Send OTP"} type="submit" />
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleVerifyOtp} noValidate>
          <div className="mb-6">
            <InputField
              icon={<KeyRound size={18} />}
              placeholder="Enter 6-digit OTP"
              type="text"
              name="otp"
              value={otp}
              onChange={(e) => { setOtp(e.target.value); setError(""); }}
              error={error}
            />
          </div>
          <PrimaryButton label={loading ? "Verifying..." : "Verify OTP"} type="submit" />
        </form>
      )}

      {step === 3 && (
        <form onSubmit={handleResetPassword} noValidate>
          <div className="mb-4">
            <InputField
              icon={<Lock size={18} />}
              placeholder="New Password"
              type="password"
              name="newPassword"
              value={newPassword}
              onChange={(e) => { setNewPassword(e.target.value); setError(""); }}
            />
          </div>
          <div className="mb-6">
            <InputField
              icon={<Lock size={18} />}
              placeholder="Confirm New Password"
              type="password"
              name="confirmPassword"
              value={confirmPassword}
              onChange={(e) => { setConfirmPassword(e.target.value); setError(""); }}
              error={error}
            />
          </div>
          <PrimaryButton label={loading ? "Resetting..." : "Set New Password"} type="submit" />
        </form>
      )}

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
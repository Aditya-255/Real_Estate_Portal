import { Mail, Lock } from "lucide-react";
import AuthLayout from "../components/auth/AuthLayout";
import InputField from "../components/auth/InputField";
import PrimaryButton from "../components/auth/PrimaryButton";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:5000/api/auth";

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState("email"); // email, otp, password
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // Step 1: Validate Email
  const validateEmail = () => {
    if (!email.trim()) {
      return "Email is required.";
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return "Please enter a valid email address.";
    }
    return "";
  };

  // Step 1: Send OTP
  const handleSendOTP = async (event) => {
    event.preventDefault();
    const nextError = validateEmail();
    setError(nextError);

    if (nextError) return;

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${API_URL}/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.toLowerCase().trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Failed to send OTP");
        return;
      }

      setSuccess("OTP sent to your email! Check your inbox.");
      setStep("otp");
      setError("");
    } catch (err) {
      console.error("Send OTP Error:", err);
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Verify OTP
  const handleVerifyOTP = async (event) => {
    event.preventDefault();

    if (!otp.trim()) {
      setError("OTP is required.");
      return;
    }

    if (otp.length !== 6) {
      setError("OTP must be 6 digits.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${API_URL}/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.toLowerCase().trim(), otp }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Invalid OTP");
        return;
      }

      setResetToken(data.resetToken);
      setSuccess("OTP verified! Now set your new password.");
      setStep("password");
      setError("");
    } catch (err) {
      console.error("Verify OTP Error:", err);
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Step 3: Reset Password
  const handleResetPassword = async (event) => {
    event.preventDefault();

    if (!newPassword.trim() || !confirmPassword.trim()) {
      setError("Both password fields are required.");
      return;
    }

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${API_URL}/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resetToken,
          newPassword,
          confirmPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Failed to reset password");
        return;
      }

      setSuccess("Password reset successfully! Redirecting to login...");
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      console.error("Reset Password Error:", err);
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Handler to go back
  const handleBack = () => {
    if (step === "email") {
      navigate("/login");
    } else if (step === "otp") {
      setStep("email");
      setOtp("");
      setError("");
      setSuccess("");
    } else if (step === "password") {
      setStep("otp");
      setNewPassword("");
      setConfirmPassword("");
      setError("");
      setSuccess("");
    }
  };

  return (
    <AuthLayout
      imageUrl="https://images.unsplash.com/photo-1460317442991-0ec209397118?w=800"
      imageAlt="Glass facade building"
    >
      {/* Step 1: Email */}
      {step === "email" && (
        <>
          <h1
            className="text-3xl font-bold text-gray-900 mb-1"
            style={{ fontFamily: "Merriweather, serif" }}
          >
            Forgot Your Password?
          </h1>
          <p className="text-sm text-gray-500 mb-8 font-[Poppins]">
            Enter your email and we'll send you an OTP to reset your password.
          </p>

          <form onSubmit={handleSendOTP} noValidate>
            <div className="mb-6">
              <InputField
                icon={<Mail size={18} />}
                placeholder="Enter your registered email"
                type="email"
                name="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError("");
                }}
                error={error}
              />
            </div>

            {error && (
              <p className="text-red-500 text-sm mb-4">{error}</p>
            )}

            {success && (
              <p className="text-green-500 text-sm mb-4">{success}</p>
            )}

            <PrimaryButton
              label={loading ? "Sending OTP..." : "Send OTP"}
              type="submit"
              disabled={loading}
            />
          </form>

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
        </>
      )}

      {/* Step 2: OTP Verification */}
      {step === "otp" && (
        <>
          <h1
            className="text-3xl font-bold text-gray-900 mb-1"
            style={{ fontFamily: "Merriweather, serif" }}
          >
            Verify OTP
          </h1>
          <p className="text-sm text-gray-500 mb-8 font-[Poppins]">
            We've sent a 6-digit OTP to <strong>{email}</strong>. Enter it below.
          </p>

          <form onSubmit={handleVerifyOTP} noValidate>
            <div className="mb-6">
              <InputField
                icon={<Mail size={18} />}
                placeholder="Enter 6-digit OTP"
                type="text"
                name="otp"
                maxLength="6"
                value={otp}
                onChange={(e) => {
                  const val = e.target.value.replace(/[^0-9]/g, "");
                  setOtp(val);
                  if (error) setError("");
                }}
                error={error}
              />
            </div>

            {error && (
              <p className="text-red-500 text-sm mb-4">{error}</p>
            )}

            {success && (
              <p className="text-green-500 text-sm mb-4">{success}</p>
            )}

            <PrimaryButton
              label={loading ? "Verifying OTP..." : "Verify OTP"}
              type="submit"
              disabled={loading}
            />
          </form>

          <p className="text-center text-sm text-gray-500 mt-5 font-[Poppins]">
            <button
              onClick={handleBack}
              className="font-semibold hover:underline"
              style={{ color: "#10AC84" }}
            >
              Back
            </button>
          </p>
        </>
      )}

      {/* Step 3: Reset Password */}
      {step === "password" && (
        <>
          <h1
            className="text-3xl font-bold text-gray-900 mb-1"
            style={{ fontFamily: "Merriweather, serif" }}
          >
            Reset Your Password
          </h1>
          <p className="text-sm text-gray-500 mb-8 font-[Poppins]">
            Enter your new password below.
          </p>

          <form onSubmit={handleResetPassword} noValidate>
            <div className="mb-6">
              <InputField
                icon={<Lock size={18} />}
                placeholder="New Password (min 6 characters)"
                type="password"
                name="newPassword"
                value={newPassword}
                onChange={(e) => {
                  setNewPassword(e.target.value);
                  if (error) setError("");
                }}
              />
            </div>

            <div className="mb-6">
              <InputField
                icon={<Lock size={18} />}
                placeholder="Confirm Password"
                type="password"
                name="confirmPassword"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (error) setError("");
                }}
                error={error}
              />
            </div>

            {error && (
              <p className="text-red-500 text-sm mb-4">{error}</p>
            )}

            {success && (
              <p className="text-green-500 text-sm mb-4">{success}</p>
            )}

            <PrimaryButton
              label={loading ? "Resetting Password..." : "Reset Password"}
              type="submit"
              disabled={loading}
            />
          </form>

          <p className="text-center text-sm text-gray-500 mt-5 font-[Poppins]">
            <button
              onClick={handleBack}
              className="font-semibold hover:underline"
              style={{ color: "#10AC84" }}
            >
              Back
            </button>
          </p>
        </>
      )}
    </AuthLayout>
  );
}
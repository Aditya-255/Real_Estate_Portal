import { Mail, Lock, User2 } from "lucide-react";
import AuthLayout from "../components/auth/AuthLayout";
import InputField from "../components/auth/InputField";
import PrimaryButton from "../components/auth/PrimaryButton";
import { useNavigate } from 'react-router-dom';
export default function SignUpPage() {
  const navigate = useNavigate();

  const handleLogin = () => {
    localStorage.setItem('isLoggedIn', 'true');
    navigate('/');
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

      {/* Fields */}
      <div className="flex flex-col gap-4 mb-6">
        <InputField icon={<User2 size={18} />} placeholder="Enter your full name" type="text" />
        <InputField icon={<Mail size={18} />} placeholder="Enter your email address" type="email" />
        <InputField icon={<Lock size={18} />} placeholder="Enter your password" type="password" />
        <InputField icon={<Lock size={18} />} placeholder="Confirm your password" type="password" />
      </div>

      {/* Create Account Button */}
      <PrimaryButton label="Create Account"  onClick={handleLogin}  />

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
import { useForm } from "react-hook-form";
import InputField from "./InputField";
import { useNavigate } from "react-router-dom";

function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({ mode: "onBlur" });

  const onSubmit = (data) => {
    console.log("Login Data:", data);

    // ✅ Simulate login success
    localStorage.setItem("isLoggedIn", "true");

    // 🔥 Notify Navbar to update instantly
    window.dispatchEvent(new Event("loginStatusChanged"));

    // ✅ Redirect to home
    navigate("/");
  };

  return (
    <form className="flex flex-col gap-5" onSubmit={handleSubmit(onSubmit)} noValidate>

      <InputField
        icon="fa-envelope"
        type="email"
        placeholder="Enter your email address"
        register={register("email", {
          required: "Email is required",
          pattern: {
            value: /^\S+@\S+\.\S+$/,
            message: "Enter a valid email address"
          }
        })}
        error={errors.email}
      />

      <InputField
        icon="fa-lock"
        type="password"
        placeholder="Enter your password"
        register={register("password", {
          required: "Password is required",
          minLength: {
            value: 6,
            message: "Password must be at least 6 characters"
          }
        })}
        error={errors.password}
      />

      <div className="flex justify-end -mt-1">
        
        <a  href="/forgot-password"
          className="text-[13px] text-[#10ac84] font-medium no-underline transition-colors duration-200 hover:text-[#1dd1a1] hover:underline"
        >
          Forgot Password?
        </a>
      </div>

      <button
        type="submit"
        className="w-full bg-gradient-to-br from-[#1dd1a1] to-[#10ac84] text-white border-none rounded-[10px] py-[13px] font-semibold text-[15px] font-[Poppins] cursor-pointer transition-all duration-200 shadow-[0_5px_16px_rgba(29,209,161,0.35)] mt-1 hover:opacity-90 hover:-translate-y-px"
      >
        Login
      </button>

      <p className="text-center text-[13.5px] text-[#636e72] mt-1">
        Don't have an account?{" "}
        
        <a  href="/signup"
          className="text-[#10ac84] font-semibold no-underline transition-colors duration-200 hover:text-[#1dd1a1] hover:underline"
        >
          Sign up for free
        </a>
      </p>

    </form>
  );
}

export default LoginForm;
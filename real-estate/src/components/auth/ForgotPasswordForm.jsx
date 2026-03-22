import { useForm } from "react-hook-form";
import InputField from "./InputField";

function ForgotPasswordForm() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({ mode: "onBlur" });

  const onSubmit = (data) => {
    console.log("Reset email:", data);
  };

  return (
    <form className="flex flex-col gap-5" onSubmit={handleSubmit(onSubmit)} noValidate>

      <InputField
        icon="fa-envelope"
        type="email"
        placeholder="Enter your registered email"
        register={register("email", {
          required: "Email is required",
          pattern: {
            value: /^\S+@\S+\.\S+$/,
            message: "Enter a valid email address"
          }
        })}
        error={errors.email}
      />

      <button
        type="submit"
        className="w-full bg-gradient-to-br from-[#1dd1a1] to-[#10ac84] text-white border-none rounded-[10px] py-[13px] font-semibold text-[15px] font-[Poppins] cursor-pointer transition-all duration-200 shadow-[0_5px_16px_rgba(29,209,161,0.35)] mt-1 hover:opacity-90 hover:-translate-y-px"
      >
        Send Reset Link
      </button>

      <p className="text-center text-[13.5px] text-[#636e72] mt-1">
        Remember your password?{" "}
        
         <a href="/login"
          className="text-[#10ac84] font-semibold no-underline transition-colors duration-200 hover:text-[#1dd1a1] hover:underline"
        >
          Back to Login
        </a>
      </p>

    </form>
  );
}

export default ForgotPasswordForm;
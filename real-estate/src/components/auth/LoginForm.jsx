import { useForm } from "react-hook-form";
import InputField from "./InputField";

function LoginForm() {

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    mode: "onBlur"
  });

  const onSubmit = (data) => {
    console.log("Login Data:", data);
  };

  return (
    <form
      className="auth-form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >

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

      <div className="forgot-link">
        <a href="/forgot-password">Forgot Password?</a>
      </div>

      <button type="submit" className="auth-btn">
        Login
      </button>

      <p className="auth-switch">
        Don't have an account? <a href="/signup">Sign up for free</a>
      </p>

    </form>
  );
}

export default LoginForm;
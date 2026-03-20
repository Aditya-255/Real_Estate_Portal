import { useForm } from "react-hook-form";
import InputField from "./InputField";

function SignupForm() {

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm({
    mode: "onBlur"
  });

  const password = watch("password");

  const onSubmit = (data) => {
    console.log("Form Data:", data);
  };

  return (
    <form
      className="auth-form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >

      <InputField
        icon="fa-user"
        type="text"
        placeholder="Enter your full name"
        register={register("name", {
          required: "Full name is required",
          minLength: {
            value: 3,
            message: "Name must be at least 3 characters"
          },
          pattern: {
            value: /^[A-Za-z\s]+$/,
            message: "Name can only contain letters"
          }
        })}
        error={errors.name}
      />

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
          },
          pattern: {
            value: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*?&]{6,}$/,
            message: "Password must contain letters and numbers"
          }
        })}
        error={errors.password}
      />

      <InputField
        icon="fa-lock"
        type="password"
        placeholder="Confirm your password"
        register={register("confirmPassword", {
          required: "Please confirm your password",
          validate: (value) =>
            value === password || "Passwords do not match"
        })}
        error={errors.confirmPassword}
      />

      <button
        type="submit"
        className="auth-btn"
      >
        Create Account
      </button>

      <p className="auth-switch">
        Already have an account?
        <a href="/login"> Login</a>
      </p>

    </form>
  );
}

export default SignupForm;
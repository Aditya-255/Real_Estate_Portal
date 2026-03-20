import { useForm } from "react-hook-form";
import InputField from "./InputField";

function ForgotPasswordForm() {

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    mode: "onBlur"
  });

  const onSubmit = (data) => {
    console.log("Reset email:", data);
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
        className="auth-btn"
      >
        Send Reset Link
      </button>

      <p className="auth-switch">
        Remember your password?
        <a href="/login"> Back to Login</a>
      </p>

    </form>
  );
}

export default ForgotPasswordForm;
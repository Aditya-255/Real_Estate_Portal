import "./Signup.css";
import { useForm } from "react-hook-form";

function Signup() {

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm();

  const password = watch("password");

  const onSubmit = (data) => {
    console.log("Form Data:", data);
  };

  return (
    <>
      <button
        className="back-btn"
        onClick={() => window.history.back()}
        title="Go Back"
      >
        <i className="fas fa-arrow-left"></i>
      </button>

      <main className="auth-page">
        <div className="auth-container">

          <section className="auth-form-section">

            <a href="/home" className="site-logo">
              <img src="/assets/images/Logo.svg" alt="RealEstate Logo" />
              <span>Real<em>Estate</em></span>
            </a>

            <h1 className="auth-title">Create an Account</h1>
            <p className="auth-subtitle">
              Join thousands of buyers and sellers on our platform
            </p>

            <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>

              {/* Name */}
              <div>
                <div className="form-input-wrapper">
                  <i className="fas fa-user form-input-icon"></i>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Enter your full name"
                    {...register("name", {
                      required: "Full name is required",
                      minLength: {
                        value: 3,
                        message: "Name must be at least 3 characters"
                      }
                    })}
                  />
                </div>
                {errors.name && (
                  <small className="text-danger">{errors.name.message}</small>
                )}
              </div>

              {/* Email */}
              <div>
                <div className="form-input-wrapper">
                  <i className="fas fa-envelope form-input-icon"></i>
                  <input
                    type="email"
                    className="form-input"
                    placeholder="Enter your email address"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^\S+@\S+\.\S+$/,
                        message: "Enter a valid email address"
                      }
                    })}
                  />
                </div>
                {errors.email && (
                  <small className="text-danger">{errors.email.message}</small>
                )}
              </div>

              {/* Password */}
              <div>
                <div className="form-input-wrapper">
                  <i className="fas fa-lock form-input-icon"></i>
                  <input
                    type="password"
                    className="form-input"
                    placeholder="Enter your password"
                    {...register("password", {
                      required: "Password is required",
                      minLength: {
                        value: 6,
                        message: "Password must be at least 6 characters"
                      }
                    })}
                  />
                </div>
                {errors.password && (
                  <small className="text-danger">{errors.password.message}</small>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <div className="form-input-wrapper">
                  <i className="fas fa-lock form-input-icon"></i>
                  <input
                    type="password"
                    className="form-input"
                    placeholder="Confirm your password"
                    {...register("confirmPassword", {
                      required: "Please confirm your password",
                      validate: (value) =>
                        value === password || "Passwords do not match"
                    })}
                  />
                </div>
                {errors.confirmPassword && (
                  <small className="text-danger">
                    {errors.confirmPassword.message}
                  </small>
                )}
              </div>

              <button type="submit" className="auth-btn">
                Create Account
              </button>

              <p className="auth-switch">
                Already have an account? <a href="/login">Login</a>
              </p>

            </form>

          </section>

          <aside className="auth-image-section">
            <div className="pattern-overlay"></div>
            <img
              src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=85"
              alt="Building"
            />
          </aside>

        </div>
      </main>
    </>
  );
}

export default Signup;
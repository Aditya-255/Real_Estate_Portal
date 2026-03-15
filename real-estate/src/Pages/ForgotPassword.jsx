import "../assets/css/Signup.css";
import ForgotPasswordForm from "../components/auth/ForgotPasswordForm";

function ForgotPassword() {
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

            <h1 className="auth-title">Forgot Your Password?</h1>

            <p className="auth-subtitle">
              Enter your email and we'll send you a reset link.
            </p>

            <ForgotPasswordForm />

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

export default ForgotPassword;
import "../assets/css/Signup.css";
import SignupForm from "../components/auth/SignupForm";

function Signup() {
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
              <img
                src="/assets/images/Logo.svg"
                alt="RealEstate Logo"
              />
              <span>
                Real<em>Estate</em>
              </span>
            </a>

            <h1 className="auth-title">
              Create an Account
            </h1>

            <p className="auth-subtitle">
              Join thousands of buyers and sellers
              on our platform
            </p>

            <SignupForm />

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
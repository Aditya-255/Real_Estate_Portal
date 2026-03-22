import SignupForm from "../components/auth/SignupForm";

function Signup() {
  return (
    <>
      {/* Back Button */}
      <button
        className="fixed top-5 left-5 z-[1000] w-10 h-10 rounded-full border-none bg-white shadow-[0_3px_12px_rgba(0,0,0,0.12)] grid place-items-center cursor-pointer transition-all duration-200 hover:-translate-x-0.5 hover:shadow-[0_5px_16px_rgba(0,0,0,0.18)]"
        onClick={() => window.history.back()}
        title="Go Back"
      >
        <i className="fas fa-arrow-left text-[#10ac84] text-[0.95rem]"></i>
      </button>

      {/* Page */}
      <main className="flex-1 flex items-center justify-center px-4 py-8 bg-white min-h-screen">
        <div className="flex w-full max-w-[1100px] bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.09)] overflow-hidden min-h-[580px]">

          {/* Form Section */}
          <section className="flex-1 px-12 py-14 flex flex-col justify-center max-[900px]:px-8 max-[576px]:px-6">

            <a href="/home" className="flex items-center gap-2.5 no-underline mb-8">
              <img src="/assets/images/Logo.svg" alt="RealEstate Logo" className="w-9 h-9 object-contain" />
              <span className="text-[1.3rem] font-bold text-[#2d3436] font-[Poppins]">
                Real<em className="text-[#1dd1a1] not-italic">Estate</em>
              </span>
            </a>

            <h1 className="font-[Merriweather] text-[1.9rem] font-bold text-[#2d3436] mb-1.5 max-[576px]:text-[1.6rem]">
              Create an Account
            </h1>

            <p className="text-sm text-[#636e72] mb-8">
              Join thousands of buyers and sellers on our platform
            </p>

            <SignupForm />
          </section>

          {/* Image Section */}
          <aside className="flex-1 relative bg-gradient-to-br from-[rgba(29,209,161,0.12)] to-[rgba(16,172,132,0.12)] flex items-center justify-center overflow-hidden max-[900px]:hidden">
            {/* Animated radial glow */}
            <div className="absolute -top-1/2 -right-1/2 w-[200%] h-[200%] bg-[radial-gradient(circle,rgba(29,209,161,0.12)_0%,transparent_70%)] animate-[pulse_14s_infinite]" />

            {/* Dot pattern overlay */}
            <div
              className="absolute top-8 right-8 w-[180px] h-[180px] opacity-50 z-0"
              style={{
                backgroundImage: "radial-gradient(circle, rgba(29,209,161,0.4) 1.5px, transparent 1.5px)",
                backgroundSize: "18px 18px",
              }}
            />

            <img
              src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=85"
              alt="Building"
              className="w-full h-full object-cover relative z-[1]"
            />
          </aside>

        </div>
      </main>
    </>
  );
}

export default Signup;
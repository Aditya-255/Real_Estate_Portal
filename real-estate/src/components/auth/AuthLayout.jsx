// components/AuthLayout.jsx
// Shared layout: left = form, right = building image

export default function AuthLayout({ children, imageUrl, imageAlt }) {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex w-full max-w-3xl">

        {/* Left: Form Area */}
        <div className="w-full md:w-1/2 p-10 flex flex-col justify-center">
          {children}
        </div>

        {/* Right: Image Area */}
        <div className="hidden md:block w-1/2 relative">
          <div className="absolute inset-0 bg-[#10AC84]/10" />
          <img
            src={imageUrl}
            alt={imageAlt}
            className="w-full h-full object-cover"
          />
        </div>

      </div>
    </div>
  );
}
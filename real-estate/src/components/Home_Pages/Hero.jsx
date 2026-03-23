import img from "../../assets/images/Homepage/img.png";

export default function Hero() {
  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">

        {/* Left Content */}
        <div className="flex-1">
          <h1
            style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "2.8rem", lineHeight: 1.2 }}
            className="text-gray-900 mb-1"
          >
            Modern living for
          </h1>
          <h1
            style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "2.8rem", lineHeight: 1.2, color: "#0d9488" }}
            className="mb-5"
          >
            everyone
          </h1>

          <p
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="text-gray-500 text-base leading-relaxed mb-8 max-w-sm"
          >
            We provide a complete service for the sale, purchase or rental of
            real estate. We have been operating in Gujarat for more than 15 years.
          </p>

          {/* Search Bar */}
          <div className="flex items-center bg-white shadow-2xl rounded-xl p-2 max-w-md border border-gray-100">
            <div className="flex-1 flex items-center gap-2 px-3">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search by location"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
                className="flex-1 text-sm text-gray-600 outline-none bg-transparent placeholder-gray-400"
              />
            </div>
            <div className="border-l border-gray-200 px-3">
              <select
                style={{ fontFamily: "'DM Sans', sans-serif" }}
                className="text-sm text-gray-600 outline-none bg-transparent cursor-pointer"
              >
                <option>Property type</option>
                <option>Villa</option>
                <option>Apartment</option>
                <option>House</option>
                <option>Commercial</option>
              </select>
            </div>
            <button
              style={{ fontFamily: "'DM Sans', sans-serif" }}
              className="bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg flex items-center gap-2 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
              </svg>
              Search
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1 w-full">
          <img
            src={img}
            alt="Modern Villa with Pool"
            className="w-full rounded-2xl object-cover shadow-xl"
            style={{ maxHeight: "380px" }}
          />
        </div>
      </div>
    </section>
  );
}
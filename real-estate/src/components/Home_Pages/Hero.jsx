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
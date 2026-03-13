const steps = [
  {
    number: 1,
    title: "Post Your Property",
    description: "Sellers list their property for free with photos, price, and details.",
  },
  {
    number: 2,
    title: "Browse Listings",
    description: "Buyers search and filter thousands of verified listings by location and type.",
  },
  {
    number: 3,
    title: "Connect Directly",
    description: "Interested buyers contact the seller directly — no agent in between.",
  },
  {
    number: 4,
    title: "Close the Deal",
    description: "Buyer and seller meet, agree on a price, and finalise on their own terms.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-4">
          <h2
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
            className="text-4xl text-gray-900 mb-2"
          >
            How It Works
          </h2>
          <p
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            className="text-gray-500 text-sm"
          >
            Simple steps to buy or sell your property
          </p>
          {/* Underline */}
          <div className="w-10 h-0.5 bg-teal-500 mx-auto mt-4" />
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-center text-center"
            >
              {/* Number Circle */}
              <div
                className="w-12 h-12 bg-[#10AC84] rounded-full flex items-center justify-center mb-5"
              >
                <span
                  style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
                  className="text-white text-lg"
                >
                  {step.number}
                </span>
              </div>

              <h3
                style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}
                className="text-gray-900 text-base mb-2"
              >
                {step.title}
              </h3>

              <p
                style={{ fontFamily: "'DM Sans', sans-serif" }}
                className="text-gray-500 text-sm leading-relaxed"
              >
                {step.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
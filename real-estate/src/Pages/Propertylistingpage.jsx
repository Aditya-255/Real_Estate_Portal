import BasicInformation from "../components/ProprtyListing/BasicInformation";
import LocationSection from "../components/ProprtyListing/LocationSection";
import PropertyDetails from "../components/ProprtyListing/PropertyDetailsSection";
import PropertyImages from "../components/ProprtyListing/PropertyImages";
import Description from "../components/ProprtyListing/DescriptionSection";

export default function PropertyListingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* <Navbar /> */}

      <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-8">

        {/* Page Header */}
        <div className="flex items-center gap-3 mb-6">
          <button className="w-8 h-8 rounded-full border border-gray-200 bg-white flex items-center justify-center text-[#10AC84] hover:bg-gray-50 transition-colors">
            ←
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Merriweather, serif" }}>
              List Your Property
            </h1>
            <p className="text-sm text-gray-500" style={{ fontFamily: "Poppins, sans-serif" }}>
              Fill in the details below to post your property listing
            </p>
          </div>
        </div>

        {/* Form Sections */}
        <div className="flex flex-col gap-5">
          <BasicInformation />
          <LocationSection />
          <PropertyDetails />
          <Description />
          <PropertyImages />
        </div>

        {/* Submit Button */}
        <button
          className="w-full mt-6 py-4 rounded-xl text-white font-semibold text-base flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
          style={{ backgroundColor: "#10AC84", fontFamily: "Poppins, sans-serif" }}
        >
        Submit Property
        </button>

      </main>

      {/* <Footer /> */}
    </div>
  );
}
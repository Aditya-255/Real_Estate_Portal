import { PROPERTY_DETAILS } from "../data/propertyDetailsData";

import ImageCarousel from "../components/propertyDetails/ImageCarousel";
import PropertyInfo from "../components/propertyDetails/PropertyInfo";
import PropertyStats from "../components/propertyDetails/PropertyStats";
import PropertyFeatures from "../components/propertyDetails/PropertyFeatures";
import PropertyMap from "../components/propertyDetails/PropertyMap";
import ContactOwner from "../components/propertyDetails/ContactOwner";

const PropertyDetails = () => {
  const property = PROPERTY_DETAILS;

  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="bg-[#f8f9fa] min-h-screen font-['Poppins']">
        <div className="container py-4 mx-auto px-4" style={{ maxWidth: "1160px" }}>

          {/* Page Heading */}
          <div className="flex items-center gap-[14px] mb-7">
            <button
              className="w-10 h-10 rounded-full border-none bg-white shadow-[0_3px_12px_rgba(0,0,0,0.1)] flex items-center justify-center cursor-pointer flex-shrink-0 transition-[transform,box-shadow] duration-200 hover:-translate-x-0.5 hover:shadow-[0_5px_16px_rgba(0,0,0,0.14)]"
              onClick={() => window.history.back()}
              title="Go Back"
            >
              <i className="fas fa-arrow-left text-[#10ac84] text-[16px] leading-none"></i>
            </button>

            <div>
              <h1 className="text-2xl font-bold m-0 leading-tight">Property Details</h1>
              <p className="text-[13px] text-[#636e72] m-0">{property.title}</p>
            </div>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 items-start">

            {/* LEFT SIDE */}
            <div>
              <div style={{ animation: "fadeUp .5s ease both", animationDelay: ".05s" }}>
                <ImageCarousel images={property.images} />
              </div>
              <div style={{ animation: "fadeUp .5s ease both", animationDelay: ".12s" }}>
                <PropertyInfo property={property} />
              </div>
              <div style={{ animation: "fadeUp .5s ease both", animationDelay: ".19s" }}>
                <PropertyStats property={property} />
              </div>
              <div style={{ animation: "fadeUp .5s ease both", animationDelay: ".26s" }}>
                <PropertyFeatures property={property} />
              </div>
              <div style={{ animation: "fadeUp .5s ease both", animationDelay: ".33s" }}>
                <PropertyMap mapUrl={property.mapUrl} />
              </div>
            </div>

            {/* RIGHT SIDEBAR */}
            <div>
              <div style={{ animation: "fadeUp .5s ease both", animationDelay: ".19s" }}>
                <ContactOwner owner={property.owner} />
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default PropertyDetails;
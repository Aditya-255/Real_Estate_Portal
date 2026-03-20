import "../assets/css/PropertyDetails.css";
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

    <div className="property-details-page">

      <div className="container py-4" style={{ maxWidth: "1160px" }}>

        {/* Page Heading */}
        <div className="page-head">

          <button
            className="back-btn"
            onClick={() => window.history.back()}
            title="Go Back"
          >
            <i className="fas fa-arrow-left"></i>
          </button>

          <div className="page-text">
            <h1 className="page-title">Property Details</h1>
            <p className="page-sub">{property.title}</p>
          </div>

        </div>


        <div className="row g-4 align-items-start">

          {/* LEFT SIDE */}
          <div className="col-lg-8">

            <ImageCarousel images={property.images} />

            <PropertyInfo property={property} />

            <PropertyStats property={property} />

            <PropertyFeatures property={property} />

            <PropertyMap mapUrl={property.mapUrl} />

          </div>


          {/* RIGHT SIDEBAR */}
          <div className="col-lg-4">

            <ContactOwner owner={property.owner} />

          </div>

        </div>

      </div>

    </div>

  );
};

export default PropertyDetails;
import { useState } from "react";
import "../assets/css/PropertyDetails.css";

import { PROPERTY_DETAILS } from "../data/propertyDetailsData";

import PropertyCarousel from "../components/propertyDetails/PropertyCarousel";
import PropertyStats from "../components/propertyDetails/PropertyStats";
import PropertyFeatures from "../components/propertyDetails/PropertyFeatures";
import ContactOwner from "../components/propertyDetails/ContactOwner";

const PropertyDetails = () => {

  const property = PROPERTY_DETAILS;
  const [wishlisted, setWishlisted] = useState(false);

  return (
    <div className="container py-4" style={{ maxWidth: "1160px" }}>

      {/* Page Header */}
      <div className="d-flex align-items-center gap-3 mb-4">
        <button className="back-btn" onClick={() => window.history.back()}>
          <i className="fas fa-arrow-left"></i>
        </button>

        <div>
          <h1 className="page-title">Property Details</h1>
          <p className="page-sub">{property.title}</p>
        </div>
      </div>

      <div className="row g-4">

        {/* LEFT */}
        <div className="col-lg-8">

          <PropertyCarousel
            images={property.images}
            wishlisted={wishlisted}
            setWishlisted={setWishlisted}
          />

          <div className="mb-4">

            <div className="d-flex gap-2 mb-2">
              <span className="pill pill-rent">
                <i className="fas fa-tag"></i> Rent
              </span>

              <span className="pill pill-active">
                <i className="fas fa-circle"></i> {property.status}
              </span>
            </div>

            <h2 className="prop-title-lg">{property.title}</h2>

            <p className="prop-location">
              <i className="fas fa-map-marker-alt"></i>
              {property.location}
            </p>

            <div className="price-tag">
              ₹ {property.price.toLocaleString()}
              <small> / month</small>
            </div>

          </div>

          <PropertyStats property={property} />

          <PropertyFeatures property={property} />

        </div>

        {/* RIGHT SIDEBAR */}
        <div className="col-lg-4">
          <ContactOwner owner={property.owner} />
        </div>

      </div>

    </div>
  );
};

export default PropertyDetails;
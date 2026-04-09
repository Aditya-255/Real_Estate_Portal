import BasicInformation from "../components/ProprtyListing/BasicInformation";
import LocationSection from "../components/ProprtyListing/LocationSection";
import PropertyDetails from "../components/ProprtyListing/PropertyDetailsSection";
import PropertyImages from "../components/ProprtyListing/PropertyImages";
import Description from "../components/ProprtyListing/DescriptionSection";
import { useState } from "react";

export default function PropertyListingPage() {
  const [formData, setFormData] = useState({
    title: "",
    purpose: "",
    propertyType: "",
    price: "",
    city: "",
    locality: "",
    googleMapUrl: "",
    bedrooms: "",
    bathrooms: "",
    areaSize: "",
    propertyAge: "",
    furnishing: "",
    facing: "",
    availability: "",
    priceNegotiable: "",
    description: "",
  });
  const [errors, setErrors] = useState({});
  const [images, setImages] = useState([]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleImagesChange = (event) => {
    const selectedFiles = Array.from(event.target.files || []);
    setImages(selectedFiles);
    setErrors((prev) => ({ ...prev, images: "" }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!formData.title.trim()) nextErrors.title = "Property title is required.";
    if (!formData.purpose) nextErrors.purpose = "Please select purpose.";
    if (!formData.propertyType) nextErrors.propertyType = "Please select property type.";

    if (!formData.price) {
      nextErrors.price = "Price is required.";
    } else if (Number(formData.price) <= 0) {
      nextErrors.price = "Price must be greater than 0.";
    }

    if (!formData.city.trim()) nextErrors.city = "City is required.";
    if (!formData.locality.trim()) nextErrors.locality = "Locality is required.";

    if (formData.googleMapUrl.trim() && !/^https?:\/\//.test(formData.googleMapUrl.trim())) {
      nextErrors.googleMapUrl = "Google Maps URL must start with http:// or https://";
    }

    ["bedrooms", "bathrooms", "areaSize"].forEach((field) => {
      if (!formData[field]) {
        nextErrors[field] = "This field is required.";
      } else if (Number(formData[field]) <= 0) {
        nextErrors[field] = "Value must be greater than 0.";
      }
    });

    if (formData.propertyAge && Number(formData.propertyAge) < 0) {
      nextErrors.propertyAge = "Property age cannot be negative.";
    }

    if (!formData.furnishing) nextErrors.furnishing = "Please select furnishing.";
    if (!formData.facing) nextErrors.facing = "Please select facing.";
    if (!formData.availability) nextErrors.availability = "Please select availability.";
    if (!formData.priceNegotiable) nextErrors.priceNegotiable = "Please select an option.";

    if (!formData.description.trim()) {
      nextErrors.description = "Description is required.";
    } else if (formData.description.trim().length < 20) {
      nextErrors.description = "Description must be at least 20 characters.";
    }

    if (images.length === 0) {
      nextErrors.images = "Please upload at least one image.";
    }
    return nextErrors;
  };

  const handleSubmit = async (event) => {
  event.preventDefault();

  const nextErrors = validate();
  setErrors(nextErrors);

  if (Object.keys(nextErrors).length > 0) return;
    const token = localStorage.getItem("token");

  if (!token) {
    alert("Please login first ❌");
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/api/property/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        ...formData,
        images: images.map((file) => file.name),
      }),
    });

    const raw = await response.text();
    let data = {};

    if (raw) {
      try {
        data = JSON.parse(raw);
      } catch {
        data = { message: raw };
      }
    }

    if (response.ok) {
      alert("Property saved in database ✅");
      console.log(data);
      return;
    }

    console.log("ERROR RESPONSE:", data);
    alert(data.error || data.message || `Request failed (${response.status})`);
  } catch (error) {
    console.error("SUBMIT ERROR:", error);
    alert(error?.message || "Network error while submitting property");
  }
};

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* <Navbar /> */}

      <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-8">
        <form onSubmit={handleSubmit} noValidate>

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
          <BasicInformation formData={formData} errors={errors} onChange={handleChange} />
          <LocationSection formData={formData} errors={errors} onChange={handleChange} />
          <PropertyDetails formData={formData} errors={errors} onChange={handleChange} />
          <Description formData={formData} errors={errors} onChange={handleChange} />
          <PropertyImages errors={errors} onImagesChange={handleImagesChange} imagesCount={images.length} />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full mt-6 py-4 rounded-xl text-white font-semibold text-base flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
          style={{ backgroundColor: "#10AC84", fontFamily: "Poppins, sans-serif" }}
        >
        Submit Property
        </button>
        </form>

      </main>

      {/* <Footer /> */}
    </div>
  );
}
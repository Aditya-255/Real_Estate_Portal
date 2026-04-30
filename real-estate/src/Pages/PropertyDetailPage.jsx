import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { ArrowLeft } from "lucide-react";

import { PROPERTIES_DATA } from "../data/propertiesData";

import ImageCarousel from "../components/details/ImageCarousel";
import PropertyInfo from "../components/details/PropertyInfo";
import PropertySpecs from "../components/details/PropertySpecs";
import PropertyDetailsSection from "../components/details/PropertyDetailsSection";
import PropertyDescription from "../components/details/PropertyDescription";
import PropertyLocation from "../components/details/PropertyLocation";
import ContactOwner from "../components/details/ContactOwner";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

const PropertyDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        setLoading(true);
        setError(null);
        
        console.log("📡 Fetching property from database:", id);
        
        const response = await fetch(`http://localhost:5000/api/property/${id}`);
        
        if (!response.ok) {
          throw new Error("Property not found");
        }
        
        const data = await response.json();
        console.log("✅ Property fetched successfully:", data.property);
        
        setProperty(data.property);
      } catch (err) {
        console.error("❌ Error fetching property:", err);
        setError(err.message);
        
        // Fallback to mock data if API fails
        const mockProperty = PROPERTIES_DATA.find((p) => p.id === Number(id));
        if (mockProperty) {
          console.log("📦 Using fallback mock data");
          setProperty(mockProperty);
        }
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProperty();
    }
  }, [id]);

  // 404 fallback
  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-[#f4f6f8]">
          <p className="text-lg font-semibold text-gray-700 font-[Poppins]">
            Loading property details...
          </p>
        </div>
        <Footer />
      </>
    );
  }

  if (!property || error) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-[#f4f6f8]">
          <p className="text-xl font-bold text-gray-700 font-[Poppins]">
            Property not found
          </p>
          <button
            onClick={() => navigate(-1)}
            className="text-sm text-[#10AC84] font-[Poppins] underline"
          >
            Go back
          </button>
        </div>
        <Footer />
      </>
    );
  }

  // Create owner object from database fields
  const owner = {
    name: property.owner_name || "Property Owner",
    email: property.owner_email || "",
    phone: property.owner_phone || "+91 98765 43210",
    avatar: property.owner_avatar || "https://i.pravatar.cc/80?img=12",
  };

  // Handle image data
  let slides = [];
  if (property.images) {
    if (Array.isArray(property.images)) {
      slides = property.images;
    } else if (typeof property.images === 'string') {
      try {
        slides = JSON.parse(property.images);
      } catch {
        slides = [property.images];
      }
    }
  }
  
  if (slides.length === 0) {
    slides = [property.image || "https://via.placeholder.com/800x600"];
  }

  return (
    <div className="min-h-screen bg-[#f4f6f8] font-[Poppins] flex flex-col">

      {/* ── Navbar at the very top ── */}
      <Navbar />

      {/* ── Page content ── */}
      <div className="flex-1">
        <div className="max-w-6xl mx-auto px-4 py-8">

          {/* ── Back header ── */}
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={() => navigate(-1)}
              className="w-9 h-9 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-gray-50 transition-colors"
            >
              <ArrowLeft size={18} className="text-gray-600" />
            </button>
            <div>
              <h1 className="text-base font-bold text-gray-800">Property Details</h1>
              <p className="text-xs text-gray-400">{property.location}</p>
            </div>
          </div>

          {/* ── Two-column layout ── */}
          <div className="flex flex-col lg:flex-row gap-6 lg:items-start">

            {/* ── LEFT COLUMN ── */}
            <div className="flex-1 flex flex-col gap-5">
              <ImageCarousel images={slides} title={property.title} />
              <PropertyInfo property={property} />
              <PropertySpecs property={property} />
              <PropertyDetailsSection />
              <PropertyDescription description={property.description} />
              <PropertyLocation location={property.location} />
            </div>

            {/* ── RIGHT COLUMN (sticky sidebar) ── */}
            <div className="w-full lg:w-80 xl:w-96 shrink-0 lg:sticky lg:top-24 self-start">
              <ContactOwner owner={owner} property={property} />
            </div>

          </div>
        </div>
      </div>

      {/* ── Footer at the very bottom ── */}
      <Footer />

    </div>
  );
};

export default PropertyDetailPage;
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useState, useEffect } from "react";
import axios from "axios";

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
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [res, favsRes] = await Promise.allSettled([
          axios.get(`http://localhost:5000/api/property/${id}`),
          localStorage.getItem("token") 
            ? axios.get("http://localhost:5000/api/favorites/my", {
                headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
              })
            : Promise.resolve({ data: { favorites: [] } })
        ]);

        if (favsRes.status === "fulfilled") {
           const favIds = new Set(favsRes.value.data.favorites.map(f => f.property_id));
           setIsFavorite(favIds.has(Number(id)));
        }

        if (res.status === "fulfilled" && res.value.data.property) {
          const p = res.value.data.property;
          let safeImgs = ["https://via.placeholder.com/800x400?text=No+Image"];
          if (Array.isArray(p.images) && p.images.length > 0) {
            safeImgs = p.images;
          } else if (typeof p.images === "string") {
            if (p.images.startsWith("{")) {
              safeImgs = p.images.replace(/^{|}$/g, '').split(',').map(s => s.replace(/^"|"$/g, ''));
            } else if (p.images.startsWith("[")) {
              try { safeImgs = JSON.parse(p.images); } catch(e){ safeImgs = [p.images]; }
            } else {
              safeImgs = [p.images];
            }
          }

          setProperty({
            id: p.property_id,
            title: p.title,
            price: Number(p.price) || 0,
            location: p.locality || p.city,
            listingType: (p.purpose && p.purpose.toLowerCase().includes("rent")) ? "rent" : "sale",
            status: p.status || "Active",
            bedrooms: p.bedrooms,
            bathrooms: p.bathrooms,
            area: p.area_size ? `${p.area_size} sq ft` : undefined,
            age: p.property_age ? `${p.property_age} Years` : undefined,
            description: p.description,
            images: safeImgs,
            owner: {
              name: p.owner_name,
              email: p.owner_email,
              phone: p.owner_phone,
              avatar: p.owner_avatar || "https://ui-avatars.com/api/?name=" + encodeURIComponent(p.owner_name)
            }
          });
        }
      } catch (err) {
        console.error("Error fetching property data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f4f6f8]">
        <p className="text-xl font-bold text-gray-500 font-[Poppins]">Loading...</p>
      </div>
    );
  }

  // 404 fallback
  if (!property) {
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

  const slides = property.images;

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
              <ImageCarousel images={slides} title={property.title} propertyId={property.id} isFavoriteInitial={isFavorite} />
              <PropertyInfo property={property} />
              <PropertySpecs property={property} />
              <PropertyDetailsSection />
              <PropertyDescription description={property.description} />
              <PropertyLocation location={property.location} />
            </div>

            {/* ── RIGHT COLUMN (sticky sidebar) ── */}
            <div className="w-full lg:w-80 xl:w-96 shrink-0 lg:sticky lg:top-24 self-start">
              <ContactOwner owner={property.owner} />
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
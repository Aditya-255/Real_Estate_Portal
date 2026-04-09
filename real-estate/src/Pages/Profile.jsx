import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ProfileBanner from "../components/profile/ProfileBanner";
import MyProperties from "../components/profile/MyProperties";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setLoading(false);
          return;
        }

        const [userRes, propertiesRes] = await Promise.all([
          fetch("http://localhost:5000/api/auth/me", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
          fetch("http://localhost:5000/api/property/my", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
        ]);

        const userData = await userRes.json();
        const propertiesData = await propertiesRes.json();

        if (userRes.ok) {
          setUser(userData.user);
        }

        if (propertiesRes.ok && Array.isArray(propertiesData.properties)) {
          const mappedProperties = propertiesData.properties.map((property) => ({
            id: property.property_id,
            title: property.title,
            address: [property.locality, property.city].filter(Boolean).join(", "),
            price: Number(property.price).toLocaleString("en-IN", {
              style: "currency",
              currency: "INR",
              maximumFractionDigits: 0,
            }),
            image:
              Array.isArray(property.images) && property.images.length > 0
                ? property.images[0]
                : "",
            status: "Active",
            raw: property,
          }));

          setProperties(mappedProperties);
        } else {
          setProperties([]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, []);

  const handleEditProperty = (property) => {
    navigate("/property-listing", {
      state: {
        editProperty: property.raw,
      },
    });
  };

  const handleDeleteProperty = async (propertyId) => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first ❌");
      return;
    }

    const shouldDelete = window.confirm("Are you sure you want to delete this property?");
    if (!shouldDelete) return;

    try {
      const response = await fetch(`http://localhost:5000/api/property/${propertyId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || data.error || "Failed to delete property");
        return;
      }

      setProperties((prev) => prev.filter((property) => property.id !== propertyId));
    } catch (error) {
      console.error("DELETE ERROR:", error);
      alert("Network error while deleting property");
    }
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!user) return <p className="text-center mt-10">Please login to view profile.</p>;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <ProfileBanner user={user} />

      <MyProperties
        properties={properties}
        onEdit={handleEditProperty}
        onDelete={handleDeleteProperty}
      />

      <Footer />
    </div>
  );
};

export default Profile;

import { useState, useEffect } from "react";
import ProfileBanner from "../components/profile/ProfileBanner";
import MyProperties from "../components/profile/MyProperties";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [properties, setProperties] = useState([]);

  // 🔥 FETCH USER FROM BACKEND
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch("http://localhost:5000/api/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          }
        });

        const data = await res.json();
        setUser(data.user);

      } catch (err) {
        console.error(err);
      }
    };

    fetchUser();
  }, []);

  if (!user) return <p className="text-center mt-10">Loading...</p>;
  console.log("USER:", user);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* ✅ PASS REAL USER */}
      <ProfileBanner user={user} />

      <MyProperties
        properties={properties}
        onEdit={() => {}}
        onDelete={() => {}}
      />

      <Footer />
    </div>
  );
};

export default Profile;
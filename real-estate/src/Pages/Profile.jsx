import { useState } from "react";
import ProfileBanner from "../components/profile/ProfileBanner";
import MyProperties from "../components/profile/MyProperties";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

// Sample property images from Unsplash (free)
const defaultProperties = [
  {
    id: 1,
    title: "Modern Family Home",
    address: "123 Oak Street, Beverly Hills, CA",
    price: "$1,250,000",
    status: "Active",
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&q=80",
  },
  {
    id: 2,
    title: "Downtown Condo",
    address: "456 Main Avenue, Los Angeles, CA",
    price: "$850,000",
    status: "Active",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&q=80",
  },
  {
    id: 3,
    title: "Suburban Villa",
    address: "789 Pine Road, Pasadena, CA",
    price: "$975,000",
    status: "Sold",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=80",
  },
  {
    id: 4,
    title: "Beachfront Property",
    address: "321 Ocean Drive, Malibu, CA",
    price: "$2,100,000",
    status: "Active",
    image: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=400&q=80",
  },
  {
    id: 5,
    title: "Mountain Cabin",
    address: "654 Forest Trail, Big Bear, CA",
    price: "$425,000",
    status: "Active",
    image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=400&q=80",
  },
  {
    id: 6,
    title: "Historic Townhouse",
    address: "987 Heritage Lane, San Francisco, CA",
    price: "$1,650,000",
    status: "Sold",
    image: "https://images.unsplash.com/photo-1464082354059-27db6ce50048?w=400&q=80",
  },
];

const userProfile = {
  firstName: "Aditya",
  lastName: "Dodiya",
  email: "adi@email.com",
  phone: "9876543210",
  memberSince: "Jan 2022",
  avatar: null,
  propertiesListed: 12,
  active: 8,
  sold: 4,
};

const Profile = () => {
  const [properties, setProperties] = useState(defaultProperties);

  const handleEdit = (property) => {
    alert(`Edit property: ${property.title}`);
    // Navigate to edit page or open modal
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this property?")) {
      setProperties((prev) => prev.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
        <Navbar/>
      <ProfileBanner user={userProfile} />
      <MyProperties
        properties={properties}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      <Footer/>
    </div>
  );
};

export default Profile;
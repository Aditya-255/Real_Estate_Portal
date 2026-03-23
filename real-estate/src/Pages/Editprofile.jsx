import { useState } from "react";
import ProfileHeader from "../components/edit_profile/Profileheader";
import PersonalInformation from "../components/edit_profile/Personalinformation ";
import AddressInformation from "../components/edit_profile/Addressinformation ";
import ChangePassword from "../components/edit_profile/Changepassword";
import FormActions from "../components/edit_profile/Formactions ";

const EditProfile = () => {
  const [personalData, setPersonalData] = useState({
    firstName: "John",
    lastName: "Smith",
    email: "john.smith@email.com",
    phone: "+1 (555) 123-4567",
    dob: "1990-05-15",
    gender: "Male",
  });

  const [addressData, setAddressData] = useState({
    street: "123 Main Street, Apt 4B",
    city: "New York",
    state: "NY",
    zip: "10001",
    country: "United States",
  });

  const handlePersonalChange = (e) => {
    setPersonalData({ ...personalData, [e.target.name]: e.target.value });
  };

  const handleAddressChange = (e) => {
    setAddressData({ ...addressData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    alert("Changes saved successfully!");
  };

  const handleCancel = () => {
    alert("Changes cancelled.");
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
      alert("Account deleted.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Top Header Banner */}
      <div className="bg-[#2ec4a9] py-8 px-20">
        <p className="text-white text-sm mb-1 opacity-80">
          Home &gt; Profile &gt; <span className="font-semibold">Edit Profile</span>
        </p>
        <h1 className="text-3xl font-extrabold text-white">Edit Profile</h1>
        <p className="text-white text-sm mt-1 opacity-80">
          Update your personal information and preferences
        </p>
      </div>

      {/* Content */}
      <div className="py-15 px-60 flex flex-col gap-6">
        <ProfileHeader />
        <PersonalInformation formData={personalData} onChange={handlePersonalChange} />
        <AddressInformation formData={addressData} onChange={handleAddressChange} />
        <ChangePassword />
        <FormActions onSave={handleSave} onCancel={handleCancel} onDelete={handleDelete} />
      </div>
    </div>
  );
};

export default EditProfile;
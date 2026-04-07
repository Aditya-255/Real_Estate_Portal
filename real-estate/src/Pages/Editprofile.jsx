import { useState } from "react";

import { Link } from "react-router-dom";
import ProfileHeader from "../components/edit_profile/Profileheader";
import PersonalInformation from "../components/edit_profile/Personalinformation ";
import AddressInformation from "../components/edit_profile/Addressinformation ";
import ChangePassword from "../components/edit_profile/Changepassword";
import FormActions from "../components/edit_profile/Formactions ";
const EditProfile = () => {
  const [personalData, setPersonalData] = useState({
    firstName: "Aditya",
    lastName: "Dodiya",
    email: "adi@email.com",
    phone: "9876543210",
    dob: "1990-05-15",
    gender: "Male",
  });

  const [addressData, setAddressData] = useState({
    street: "Radha Meeera Park",
    city: "Rajkot",
    state: "Gujarat",
    zip: "360004",
    country: "India",
  });
  const [passwordData, setPasswordData] = useState({
    current: "",
    newPass: "",
    confirm: "",
  });
  const [errors, setErrors] = useState({
    personal: {},
    address: {},
    password: {},
  });

  const handlePersonalChange = (e) => {
    const { name, value } = e.target;
    setPersonalData({ ...personalData, [name]: value });
    setErrors((prev) => ({ ...prev, personal: { ...prev.personal, [name]: "" } }));
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setAddressData({ ...addressData, [name]: value });
    setErrors((prev) => ({ ...prev, address: { ...prev.address, [name]: "" } }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData({ ...passwordData, [name]: value });
    setErrors((prev) => ({ ...prev, password: { ...prev.password, [name]: "" } }));
  };

  const validate = () => {
    const nextErrors = {
      personal: {},
      address: {},
      password: {},
    };

    if (!personalData.firstName.trim()) nextErrors.personal.firstName = "First name is required.";
    if (!personalData.lastName.trim()) nextErrors.personal.lastName = "Last name is required.";

    if (!personalData.email.trim()) {
      nextErrors.personal.email = "Email is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(personalData.email)) {
      nextErrors.personal.email = "Please enter a valid email address.";
    }

    if (!personalData.phone.trim()) {
      nextErrors.personal.phone = "Phone number is required.";
    } else if (!/^\d{10}$/.test(personalData.phone.trim())) {
      nextErrors.personal.phone = "Phone number must be 10 digits.";
    }

    if (!addressData.street.trim()) nextErrors.address.street = "Street is required.";
    if (!addressData.city.trim()) nextErrors.address.city = "City is required.";
    if (!addressData.state.trim()) nextErrors.address.state = "State is required.";

    if (!addressData.zip.trim()) {
      nextErrors.address.zip = "Zip code is required.";
    } else if (!/^\d{5,6}$/.test(addressData.zip.trim())) {
      nextErrors.address.zip = "Zip code must be 5 or 6 digits.";
    }

    if (!addressData.country.trim()) nextErrors.address.country = "Country is required.";

    const hasPasswordInput =
      passwordData.current.trim() || passwordData.newPass.trim() || passwordData.confirm.trim();

    if (hasPasswordInput) {
      if (!passwordData.current.trim()) {
        nextErrors.password.current = "Current password is required.";
      }
      if (!passwordData.newPass.trim()) {
        nextErrors.password.newPass = "New password is required.";
      } else if (passwordData.newPass.length < 6) {
        nextErrors.password.newPass = "New password must be at least 6 characters.";
      }
      if (!passwordData.confirm.trim()) {
        nextErrors.password.confirm = "Please confirm your new password.";
      } else if (passwordData.confirm !== passwordData.newPass) {
        nextErrors.password.confirm = "Passwords do not match.";
      }
    }

    return nextErrors;
  };

  const handleSave = () => {
    const nextErrors = validate();
    setErrors(nextErrors);

    const hasErrors = ["personal", "address", "password"].some(
      (section) => Object.keys(nextErrors[section]).length > 0,
    );

    if (hasErrors) {
      return;
    }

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
            <Link to="/" className="hover:underline">Home</Link>
            {" > "}
            <Link to="/profile" className="hover:underline">Profile</Link>
            {" > "}
            <span className="font-semibold">Edit Profile</span>
          </p>
        <h1 className="text-3xl font-extrabold text-white">Edit Profile</h1>
        <p className="text-white text-sm mt-1 opacity-80">
          Update your personal information and preferences
        </p>
      </div>

      {/* Content */}
      <div className="py-15 px-60 flex flex-col gap-6">
        <ProfileHeader />
        <PersonalInformation formData={personalData} onChange={handlePersonalChange} errors={errors.personal} />
        <AddressInformation formData={addressData} onChange={handleAddressChange} errors={errors.address} />
        <ChangePassword formData={passwordData} onChange={handlePasswordChange} errors={errors.password} />
        <FormActions onSave={handleSave} onCancel={handleCancel} onDelete={handleDelete} />
      </div>
    </div>
  );
};

export default EditProfile;
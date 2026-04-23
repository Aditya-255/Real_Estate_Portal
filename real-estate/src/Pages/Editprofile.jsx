import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ProfileHeader from "../components/edit_profile/Profileheader";
import PersonalInformation from "../components/edit_profile/Personalinformation ";
import AddressInformation from "../components/edit_profile/Addressinformation ";
import ChangePassword from "../components/edit_profile/Changepassword";
import FormActions from "../components/edit_profile/Formactions ";
const EditProfile = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [personalData, setPersonalData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dob: "",
    gender: "Male",
  });

  const [addressData, setAddressData] = useState({
    street: "",
    city: "",
    state: "",
    zip: "",
    country: "India",
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [avatar, setAvatar] = useState("");
  const [errors, setErrors] = useState({
    personal: {},
    address: {},
    password: {},
  });

  const normalizeRole = (roleValue) =>
    (roleValue || "user").toString().trim().toLowerCase();

  const getStoredRole = () => {
    try {
      const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
      return normalizeRole(storedUser?.role || localStorage.getItem("role"));
    } catch {
      return normalizeRole(localStorage.getItem("role"));
    }
  };

  useEffect(() => {
    const loadProfile = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setLoading(false);
        navigate("/login");
        return;
      }

      try {
        const response = await fetch("http://localhost:5000/api/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          navigate("/login");
          return;
        }

        const user = data.user || {};

        setPersonalData({
          firstName: user.full_name || "",
          lastName: "",
          email: user.email || "",
          phone: user.phone || "",
          dob: user.dob ? String(user.dob).slice(0, 10) : "",
          gender: user.gender || "Male",
        });

        setAddressData({
          street: user.street || "",
          city: user.city || "",
          state: user.state || "",
          zip: user.zip || "",
          country: user.country || "India",
        });

        setAvatar(user.avatar || "");
      } catch (error) {
        console.error(error);
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [navigate]);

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

    if (!personalData.dob.trim()) nextErrors.personal.dob = "Date of birth is required.";
    if (!personalData.gender.trim()) nextErrors.personal.gender = "Gender is required.";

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
      passwordData.currentPassword.trim() ||
      passwordData.newPassword.trim() ||
      passwordData.confirmPassword.trim();

    if (hasPasswordInput) {
      if (!passwordData.currentPassword.trim()) {
        nextErrors.password.currentPassword = "Current password is required.";
      }
      if (!passwordData.newPassword.trim()) {
        nextErrors.password.newPassword = "New password is required.";
      } else if (passwordData.newPassword.length < 6) {
        nextErrors.password.newPassword = "New password must be at least 6 characters.";
      }
      if (!passwordData.confirmPassword.trim()) {
        nextErrors.password.confirmPassword = "Please confirm your new password.";
      } else if (passwordData.confirmPassword !== passwordData.newPassword) {
        nextErrors.password.confirmPassword = "Passwords do not match.";
      }
    }

    return nextErrors;
  };

  const handleSave = async () => {
    const nextErrors = validate();
    setErrors(nextErrors);

    const hasErrors = ["personal", "address", "password"].some(
      (section) => Object.keys(nextErrors[section]).length > 0,
    );

    if (hasErrors) {
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/me", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          full_name: personalData.firstName.trim(),
          email: personalData.email.trim(),
          phone: personalData.phone.trim(),
          avatar: avatar.trim(),
          city: addressData.city.trim(),
          street: addressData.street.trim(),
          state: addressData.state.trim(),
          zip: addressData.zip.trim(),
          country: addressData.country.trim(),
          dob: personalData.dob.trim(),
          gender: personalData.gender.trim(),
          currentPassword: passwordData.currentPassword.trim(),
          newPassword: passwordData.newPassword.trim(),
          confirmPassword: passwordData.confirmPassword.trim(),
        }),
      });

      let data = null;
      try {
        data = await response.json();
      } catch {
        data = null;
      }

      if (!response.ok) {
        const fallbackMessage =
          response.status === 413
            ? "Image is too large. Please upload a smaller image."
            : "Failed to update profile";
        alert(data?.message || fallbackMessage);
        return;
      }

      const normalizedUser = {
        ...data.user,
        role: normalizeRole(data?.user?.role || getStoredRole()),
      };

      localStorage.setItem("user", JSON.stringify(normalizedUser));
      localStorage.setItem("role", normalizedUser.role);
      window.dispatchEvent(new Event("user-updated"));

      alert("Changes saved successfully!");
      navigate("/profile");
    } catch (error) {
      console.error(error);
      alert("Network error while saving profile");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    window.location.reload();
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
        <ProfileHeader avatar={avatar} onAvatarChange={setAvatar} />
        <PersonalInformation formData={personalData} onChange={handlePersonalChange} errors={errors.personal} />
        <AddressInformation formData={addressData} onChange={handleAddressChange} errors={errors.address} />
        <ChangePassword formData={passwordData} onChange={handlePasswordChange} errors={errors.password} />
        <div className="flex flex-col items-center gap-3">
          <FormActions onSave={handleSave} onCancel={handleCancel} onDelete={handleDelete} />
          {saving ? <p className="text-sm text-gray-500">Saving changes...</p> : null}
          {loading ? <p className="text-sm text-gray-500">Loading profile...</p> : null}
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
import { useEffect, useState } from "react";
import { FaUser } from "react-icons/fa";

const MAX_AVATAR_SIZE_MB = 8;
const AVATAR_MAX_DIMENSION = 512; // px
const AVATAR_JPEG_QUALITY = 0.82; // 0..1

const ProfileHeader = ({ avatar, onAvatarChange }) => {
  const [preview, setPreview] = useState(avatar || "");

  useEffect(() => {
    setPreview(avatar || "");
  }, [avatar]);

  const compressToDataUrl = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Failed to read image"));
      reader.onload = () => {
        const dataUrl = typeof reader.result === "string" ? reader.result : "";
        const img = new Image();
        img.onerror = () => reject(new Error("Invalid image"));
        img.onload = () => {
          const scale = Math.min(
            1,
            AVATAR_MAX_DIMENSION / Math.max(img.width || 1, img.height || 1),
          );
          const targetW = Math.max(1, Math.round(img.width * scale));
          const targetH = Math.max(1, Math.round(img.height * scale));

          const canvas = document.createElement("canvas");
          canvas.width = targetW;
          canvas.height = targetH;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            reject(new Error("Canvas not supported"));
            return;
          }

          ctx.drawImage(img, 0, 0, targetW, targetH);
          const jpegDataUrl = canvas.toDataURL("image/jpeg", AVATAR_JPEG_QUALITY);
          resolve(jpegDataUrl);
        };
        img.src = dataUrl;
      };
      reader.readAsDataURL(file);
    });

  const handleImageChange = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    if (file.size > MAX_AVATAR_SIZE_MB * 1024 * 1024) {
      alert(`Image size must be less than ${MAX_AVATAR_SIZE_MB}MB.`);
      return;
    }

    try {
      const compressedDataUrl = await compressToDataUrl(file);
      setPreview(compressedDataUrl);
      onAvatarChange?.(compressedDataUrl);
    } catch (error) {
      console.error(error);
      alert("Failed to process image. Please try a different photo.");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-8 flex flex-col items-center gap-3">
      <label className="cursor-pointer group relative">
        <div className="w-24 h-24 rounded-full bg-[#2ec4a9] flex items-center justify-center overflow-hidden">
          {preview ? (
            <img src={preview} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            <FaUser className="text-white text-4xl" />
          )}
          <div className="absolute inset-0 rounded-full bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="text-white text-xs font-semibold">Change</span>
          </div>
        </div>
        <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
      </label>
      <div className="text-center">
        <p className="font-semibold text-gray-800 text-base">Profile Picture</p>
        <p className="text-gray-400 text-sm">Click to upload a new photo</p>
      </div>
    </div>
  );
};

export default ProfileHeader;
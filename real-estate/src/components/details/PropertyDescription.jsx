import { AlignLeft } from "lucide-react";

const DEFAULT_DESC =
  "Well-maintained property located in a prime residential area with excellent connectivity and nearby amenities. Perfect for families looking for comfort and convenience.";

const PropertyDescription = ({ description }) => {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <AlignLeft size={16} style={{ color: "#10AC84" }} />
        <h2 className="text-sm font-bold text-gray-800 font-[Poppins]">Description</h2>
      </div>

      <p className="text-sm text-gray-500 font-[Poppins] leading-relaxed">
        {description || DEFAULT_DESC}
      </p>
    </div>
  );
};

export default PropertyDescription;
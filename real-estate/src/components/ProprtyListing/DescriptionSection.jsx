import { MenuIcon } from "lucide-react";
import SectionCard from "./SectionCard";


export default function Description({ formData, errors, onChange }) {
  return (
    <SectionCard icon={<MenuIcon size={18} />} title="Description">
      <div>
        <textarea
          name="description"
          value={formData.description}
          onChange={onChange}
          rows={5}
          placeholder="Describe your property — highlights, surroundings, special features..."
          className={`w-full border rounded-lg px-4 py-3 text-sm text-gray-700 placeholder-gray-400 outline-none transition-colors resize-none ${
            errors.description ? "border-red-500 focus:border-red-500" : "border-gray-200 focus:border-[#10AC84]"
          }`}
          style={{ fontFamily: "Poppins, sans-serif" }}
        />
        {errors.description ? <p className="text-xs text-red-600 mt-1">{errors.description}</p> : null}
      </div>
    </SectionCard>
  );
}


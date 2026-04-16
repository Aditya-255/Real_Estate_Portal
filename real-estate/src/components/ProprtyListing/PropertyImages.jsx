import { LucideImage, Cloud } from "lucide-react";
import SectionCard from "./SectionCard";

export default function PropertyImages({ errors, onImagesChange, imagesCount }) {
  return (
    <SectionCard icon={<LucideImage size={18} />} title="Property Images">
      <label className="border-2 border-dashed border-gray-200 rounded-xl p-10 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-[#10AC84] transition-colors">
        <input type="file" accept="image/*" multiple className="hidden" onChange={onImagesChange} />
        <div className="text-4xl text-[#10AC84]"><Cloud size={30} fill="#10AC84" /></div>
        <p className="text-sm text-gray-500" style={{ fontFamily: "Poppins, sans-serif" }}>
          Drag & drop images here, or{" "}
          <span className="text-[#10AC84] font-medium">browse files</span>
        </p>
        <p className="text-xs text-gray-400" style={{ fontFamily: "Poppins, sans-serif" }}>
          JPG, PNG, WEBP — multiple allowed
        </p>
        {imagesCount > 0 ? (
          <p className="text-xs text-[#10AC84]" style={{ fontFamily: "Poppins, sans-serif" }}>
            {imagesCount} image(s) selected
          </p>
        ) : null}
      </label>
      {errors.images ? <p className="text-xs text-red-600 mt-2">{errors.images}</p> : null}
    </SectionCard>
  );
}
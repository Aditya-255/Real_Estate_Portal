import { LucideImage, Cloud } from "lucide-react";
import SectionCard from "./SectionCard";

export default function PropertyImages() {
  return (
    <SectionCard icon={<LucideImage size={18} />} title="Property Images">
      <div className="border-2 border-dashed border-gray-200 rounded-xl p-10 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-[#10AC84] transition-colors">
        <div className="text-4xl text-[#10AC84]"><Cloud size={30} fill="#10AC84" /></div>
        <p className="text-sm text-gray-500" style={{ fontFamily: "Poppins, sans-serif" }}>
          Drag & drop images here, or{" "}
          <span className="text-[#10AC84] font-medium cursor-pointer">browse files</span>
        </p>
        <p className="text-xs text-gray-400" style={{ fontFamily: "Poppins, sans-serif" }}>
          JPG, PNG, WEBP — multiple allowed
        </p>
      </div>
    </SectionCard>
  );
}
import { MenuIcon } from "lucide-react";
import SectionCard from "./SectionCard";


export default function Description() {
  return (
    <SectionCard icon={<MenuIcon size={18} />} title="Description">
      <textarea
        rows={5}
        placeholder="Describe your property — highlights, surroundings, special features..."
        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-[#10AC84] transition-colors resize-none"
        style={{ fontFamily: "Poppins, sans-serif" }}
      />
    </SectionCard>
  );
}


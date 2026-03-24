import { MapPin } from "lucide-react";
import InputField from "../auth/InputField";
import SectionCard from "./SectionCard";


export default function LocationSection() {
  return (
    <SectionCard icon={<MapPin size={18} />} title="Location">
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <InputField label="City" placeholder="e.g. Ahmedabad" />
          <InputField label="Locality" placeholder="e.g. Navrangpura" />
        </div>
        <InputField
          label="Google Maps Embed URL"
          placeholder="Paste the src URL from Google Maps embed code"
          hint="Google Maps → Share → Embed a map → Copy the src URL"
        />
      </div>
    </SectionCard>
  );
}

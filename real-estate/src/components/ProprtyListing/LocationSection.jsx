import { MapPin } from "lucide-react";
import InputField from "../auth/InputField";
import SectionCard from "./SectionCard";


export default function LocationSection({ formData, errors, onChange }) {
  return (
    <SectionCard icon={<MapPin size={18} />} title="Location">
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <InputField label="City" placeholder="e.g. Ahmedabad" name="city" value={formData.city} onChange={onChange} error={errors.city} />
          <InputField label="Locality" placeholder="e.g. Navrangpura" name="locality" value={formData.locality} onChange={onChange} error={errors.locality} />
        </div>
        <InputField
          label="Google Maps Embed URL"
          placeholder="Paste the src URL from Google Maps embed code"
          hint="Google Maps → Share → Embed a map → Copy the src URL"
          name="googleMapUrl"
          value={formData.googleMapUrl}
          onChange={onChange}
          error={errors.googleMapUrl}
        />
      </div>
    </SectionCard>
  );
}

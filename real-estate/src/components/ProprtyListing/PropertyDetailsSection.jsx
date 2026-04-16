import { MenuIcon } from "lucide-react";
import InputField from "../auth/InputField";
import SectionCard from "./SectionCard";
import SelectField from "./SelectField";

export default function PropertyDetails({ formData, errors, onChange }) {
  return (
    <SectionCard icon={<MenuIcon size={18} />} title="Property Details">
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <InputField label="Bedrooms" placeholder="e.g. 2" type="number" name="bedrooms" value={formData.bedrooms} onChange={onChange} error={errors.bedrooms} />
          <InputField label="Bathrooms" placeholder="e.g. 2" type="number" name="bathrooms" value={formData.bathrooms} onChange={onChange} error={errors.bathrooms} />
          <InputField label="Area Size (sq ft)" placeholder="e.g. 1100" type="number" name="areaSize" value={formData.areaSize} onChange={onChange} error={errors.areaSize} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <InputField label="Property Age (years)" placeholder="e.g. 5" type="number" name="propertyAge" value={formData.propertyAge} onChange={onChange} error={errors.propertyAge} />
          <SelectField label="Furnishing" options={["Select", "Unfurnished", "Semi-Furnished", "Fully Furnished"]} name="furnishing" value={formData.furnishing} onChange={onChange} error={errors.furnishing} />
          <SelectField label="Facing" options={["Select", "North", "South", "East", "West"]} name="facing" value={formData.facing} onChange={onChange} error={errors.facing} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SelectField label="Availability" options={["Select", "Immediate", "Within 1 Month", "Within 3 Months"]} name="availability" value={formData.availability} onChange={onChange} error={errors.availability} />
          <SelectField label="Price Negotiable" options={["Select", "Yes", "No"]} name="priceNegotiable" value={formData.priceNegotiable} onChange={onChange} error={errors.priceNegotiable} />
        </div>
      </div>
    </SectionCard>
  );
}
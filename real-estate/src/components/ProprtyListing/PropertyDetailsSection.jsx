import { MenuIcon } from "lucide-react";
import InputField from "../auth/InputField";
import SectionCard from "./SectionCard";
import SelectField from "./SelectField";

export default function PropertyDetails() {
  return (
    <SectionCard icon={<MenuIcon size={18} />} title="Property Details">
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <InputField label="Bedrooms" placeholder="e.g. 2" type="number" />
          <InputField label="Bathrooms" placeholder="e.g. 2" type="number" />
          <InputField label="Area Size (sq ft)" placeholder="e.g. 1100" type="number" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <InputField label="Property Age (years)" placeholder="e.g. 5" type="number" />
          <SelectField label="Furnishing" options={["Select", "Unfurnished", "Semi-Furnished", "Fully Furnished"]} />
          <SelectField label="Facing" options={["Select", "North", "South", "East", "West"]} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SelectField label="Availability" options={["Select", "Immediate", "Within 1 Month", "Within 3 Months"]} />
          <SelectField label="Price Negotiable" options={["Select", "Yes", "No"]} />
        </div>
      </div>
    </SectionCard>
  );
}
import { Home } from "lucide-react";
import InputField from "../auth/InputField";
import SectionCard from "./SectionCard";
import SelectField from "./SelectField";

export default function BasicInformation() {
  return (
    <SectionCard icon={<Home size={18} />} title="Basic Information">
      <div className="flex flex-col gap-4">
        <InputField label="Property Title" placeholder="e.g. 2 BHK Flat in Navrangpura" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SelectField label="Purpose" options={["Select Purpose", "For Rent", "For Sale"]} />
          <SelectField label="Property Type" options={["Select Type", "Apartment", "Villa", "Plot", "Commercial"]} />
        </div>

        <InputField
          label="Price (₹)"
          placeholder="Enter amount"
          type="number"
          hint="For Rent → Monthly amount | For Sale → Total amount"
        />
      </div>
    </SectionCard>
  );
}
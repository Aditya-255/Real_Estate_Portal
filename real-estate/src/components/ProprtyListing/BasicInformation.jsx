import { Home } from "lucide-react";
import InputField from "../auth/InputField";
import SectionCard from "./SectionCard";
import SelectField from "./SelectField";
import { PROPERTY_TYPES } from "../../data/propertyConstants";

export default function BasicInformation({ formData, errors, onChange }) {
  return (
    <SectionCard icon={<Home size={18} />} title="Basic Information">
      <div className="flex flex-col gap-4">
        <InputField
          label="Property Title"
          placeholder="e.g. 2 BHK Flat in Navrangpura"
          name="title"
          value={formData.title}
          onChange={onChange}
          error={errors.title}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SelectField
            label="Purpose"
            options={["Select Purpose", "For Rent", "For Sale"]}
            name="purpose"
            value={formData.purpose}
            onChange={onChange}
            error={errors.purpose}
          />
          <SelectField
            label="Property Type"
            options={["Select Type", ...PROPERTY_TYPES]}
            name="propertyType"
            value={formData.propertyType}
            onChange={onChange}
            error={errors.propertyType}
          />
        </div>

        <InputField
          label="Price (₹)"
          placeholder="Enter amount"
          type="number"
          hint="For Rent → Monthly amount | For Sale → Total amount"
          name="price"
          value={formData.price}
          onChange={onChange}
          error={errors.price}
        />
      </div>
    </SectionCard>
  );
}
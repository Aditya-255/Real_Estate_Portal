const PropertyStats = ({ property }) => {
  const chips = [
    { icon: "fa-door-open",      label: "Bedrooms",     value: `${property.beds} BHK` },
    { icon: "fa-bath",           label: "Bathrooms",    value: property.baths },
    { icon: "fa-vector-square",  label: "Area",         value: `${property.area} sq ft` },
    { icon: "fa-building",       label: "Property Age", value: `${property.age} Years` },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4 font-['Poppins']">
      {chips.map(({ icon, label, value }) => (
        <div
          key={label}
          className="bg-white rounded-[12px] px-4 py-[14px] flex items-center gap-3 shadow-[0_3px_12px_rgba(0,0,0,0.06)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(0,0,0,0.1)]"
        >
          <div className="w-10 h-10 bg-[rgba(29,209,161,0.12)] rounded-[10px] flex items-center justify-center text-[1.05rem] text-[#10ac84] flex-shrink-0">
            <i className={`fas ${icon}`}></i>
          </div>
          <div>
            <div className="text-[11px] text-[#636e72] uppercase tracking-[0.05em]">{label}</div>
            <div className="font-semibold text-[14px] mt-[1px]">{value}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PropertyStats;
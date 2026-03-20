const PropertyBadge = ({ type }) => {
  const isRent = type === "rent";

  return (
    <span
      className="text-white text-[12px] font-semibold font-[Poppins] px-3 py-1 rounded-full"
      style={{ backgroundColor: isRent ? "#FBBF24" : "#10AC84" }}
    >
      {isRent ? "Rent" : "Sale"}
    </span>
  );
};

export default PropertyBadge;
const PropertyBadge = ({ type }) => {
  const isRent = type === "rent";

  return (
    <span
      className="text-white text-[12px] font-semibold font-[Poppins] px-3 py-1 rounded-full"
      style={{ backgroundColor: isRent ? "#10AC84" : "#FBBF24" }}
    >
      {isRent ? "For Rent" : "For Sale"}
    </span>
  );
};

export default PropertyBadge;
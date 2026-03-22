const FavoriteBadge = ({ type }) => {
  const isRent = type === "rent";

  return (
    <span
      className={`inline-flex items-center gap-[5px] text-[11px] font-semibold
                  tracking-[0.06em] uppercase py-[5px] px-[13px] rounded-full
                  ${isRent
                    ? "bg-[rgba(29,209,161,0.85)] text-white"
                    : "bg-[rgba(253,203,110,0.95)] text-[#7d4e00]"
                  }`}
    >
      <i className={isRent ? "fas fa-key" : "fas fa-tag"}></i>
      {isRent ? " For Rent" : " For Sale"}
    </span>
  );
};

export default FavoriteBadge;
const FavoriteBadge = ({ type }) => {

  const isRent = type === "rent";

  return (
    <span className={`pill ${isRent ? "pill-rent" : "pill-sale"}`}>
      <i className={isRent ? "fas fa-key" : "fas fa-tag"}></i>
      {isRent ? " For Rent" : " For Sale"}
    </span>
  );
};

export default FavoriteBadge;
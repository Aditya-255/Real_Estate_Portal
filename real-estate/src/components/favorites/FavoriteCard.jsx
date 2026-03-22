import FavoriteBadge from "./FavoriteBadge";
import FavoriteSpecs from "./FavoriteSpecs";

const FavoriteCard = ({ property, removeFavorite, viewProperty }) => {
  const { id, title, location, price, image, type } = property;

  return (
    /* prop-card */
    <div className="bg-white rounded-2xl overflow-hidden shadow-[0_5px_20px_rgba(0,0,0,0.07)]
                    transition-all duration-[250ms] h-full group
                    hover:-translate-y-[5px] hover:shadow-[0_14px_36px_rgba(0,0,0,0.12)]">

      {/* prop-img */}
      <div className="relative h-[220px] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-[350ms] ease-in-out
                     group-hover:scale-105"
        />
        {/* prop-badge */}
        <div className="absolute top-[13px] left-[14px] z-[2]">
          <FavoriteBadge type={type} />
        </div>
      </div>

      {/* prop-body */}
      <div className="p-[18px]">

        {/* prop-title */}
        <div className="text-base font-semibold leading-[1.45] mb-[6px] text-[#2d3436]">
          {title}
        </div>

        {/* prop-location */}
        <div className="text-[13px] text-[#636e72] flex items-center gap-[5px] mb-3">
          <i className="fas fa-map-marker-alt text-[#1dd1a1] text-[0.8rem]"></i>
          {location}
        </div>

        <FavoriteSpecs property={property} />

        {/* prop-price */}
        <div className="text-[1.4rem] font-bold text-[#10ac84] leading-none">
          ₹ {price.toLocaleString()}
          {type === "rent" && (
            <small className="text-[0.85rem] font-normal text-[#636e72]"> / mo</small>
          )}
        </div>

        {/* prop-actions */}
        <div className="flex gap-2 pt-[14px] mt-[14px] border-t border-[#f0f0f0]">

          <button
            onClick={() => viewProperty(id)}
            className="flex-1 py-[9px] px-3 rounded-[9px] border-0
                       font-['Poppins'] text-[13px] font-medium cursor-pointer
                       flex items-center justify-center gap-[6px] transition-all duration-200
                       bg-[rgba(29,209,161,0.1)] text-[#10ac84]
                       hover:bg-[#1dd1a1] hover:text-white"
          >
            <i className="fas fa-eye"></i> View
          </button>

          <button
            onClick={() => removeFavorite(id)}
            className="flex-1 py-[9px] px-3 rounded-[9px] border-0
                       font-['Poppins'] text-[13px] font-medium cursor-pointer
                       flex items-center justify-center gap-[6px] transition-all duration-200
                       bg-[rgba(255,107,107,0.1)] text-[#ff6b6b]
                       hover:bg-[#ff6b6b] hover:text-white"
          >
            <i className="fas fa-heart-broken"></i> Remove
          </button>

        </div>
      </div>
    </div>
  );
};

export default FavoriteCard;
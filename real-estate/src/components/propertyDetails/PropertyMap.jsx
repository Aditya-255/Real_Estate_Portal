const PropertyMap = ({ mapUrl }) => {
  return (
    <div className="bg-white rounded-[15px] p-6 shadow-[0_5px_20px_rgba(0,0,0,0.06)] font-['Poppins']">

      {/* Section Title */}
      <div className="text-[0.95rem] font-semibold mb-4 flex items-center gap-2">
        <i className="fas fa-map-marked-alt text-[#1dd1a1]"></i>
        Location
      </div>

      <iframe
        className="w-full h-[260px] border-0 rounded-[12px] block"
        src={mapUrl}
        loading="lazy"
        allowFullScreen
      />

    </div>
  );
};

export default PropertyMap;
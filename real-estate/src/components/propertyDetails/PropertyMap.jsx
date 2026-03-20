const PropertyMap = ({ mapUrl }) => {

  return (
    <div className="scard">

      <div className="scard-title">
        <i className="fas fa-map-marked-alt"></i> Location
      </div>

      <iframe
        className="map-frame"
        src={mapUrl}
        loading="lazy"
        allowFullScreen
      ></iframe>

    </div>
  );
};

export default PropertyMap;
import { useState } from "react";

const PropertyCarousel = ({ images, wishlisted, setWishlisted }) => {

  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prev = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="prop-carousel mb-4">

      <img src={images[current]} alt="property" className="carousel-img" />

      <button className="carousel-btn left" onClick={prev}>
        ‹
      </button>

      <button className="carousel-btn right" onClick={next}>
        ›
      </button>

      <div className="img-counter">
        {current + 1} / {images.length}
      </div>

      <button
        className={`wishlist-btn ${wishlisted ? "wishlisted" : ""}`}
        onClick={() => setWishlisted(!wishlisted)}
      >
        <i className={wishlisted ? "fas fa-heart" : "far fa-heart"}></i>
      </button>

    </div>
  );
};

export default PropertyCarousel;
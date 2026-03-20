import { useState } from "react";

const ImageCarousel = ({ images }) => {

  const [wishlisted, setWishlisted] = useState(false);
  const [current, setCurrent] = useState(1);

  const total = images.length;

  const toggleWishlist = () => {
    setWishlisted(!wishlisted);
  };

  const handleSlide = (index) => {
    setCurrent(index + 1);
  };

  return (
    <div className="prop-carousel mb-4">

      {/* Bootstrap Carousel */}
      <div
        id="imgCarousel"
        className="carousel slide"
        data-bs-ride="false"
      >

        {/* Indicators */}
        <div className="carousel-indicators">

          {images.map((_, index) => (

            <button
              key={index}
              type="button"
              data-bs-target="#imgCarousel"
              data-bs-slide-to={index}
              className={index === 0 ? "active" : ""}
              onClick={() => handleSlide(index)}
            />

          ))}

        </div>

        {/* Slides */}
        <div className="carousel-inner">

          {images.map((img, index) => (

            <div
              key={index}
              className={`carousel-item ${index === 0 ? "active" : ""}`}
              onClick={() => handleSlide(index)}
            >

              <img
                src={img}
                alt={`Property ${index + 1}`}
                className="d-block w-100"
              />

            </div>

          ))}

        </div>

        {/* Prev Button */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#imgCarousel"
          data-bs-slide="prev"
          onClick={() =>
            setCurrent(current === 1 ? total : current - 1)
          }
        >

          <span className="carousel-control-prev-icon"></span>

        </button>

        {/* Next Button */}
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#imgCarousel"
          data-bs-slide="next"
          onClick={() =>
            setCurrent(current === total ? 1 : current + 1)
          }
        >

          <span className="carousel-control-next-icon"></span>

        </button>

      </div>

      {/* Image Counter */}
      <div className="img-counter">
        <i className="fas fa-images me-1"></i>
        {current} / {total}
      </div>

      {/* Wishlist Button */}
      <button
        className={`wishlist-btn ${wishlisted ? "wishlisted" : ""}`}
        onClick={toggleWishlist}
        title="Save to Wishlist"
      >

        <i className={wishlisted ? "fas fa-heart" : "far fa-heart"}></i>

      </button>

    </div>
  );
};

export default ImageCarousel;
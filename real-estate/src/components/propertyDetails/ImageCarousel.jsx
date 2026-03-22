import { useState } from "react";

const ImageCarousel = ({ images }) => {
  const [wishlisted, setWishlisted] = useState(false);
  const [current, setCurrent] = useState(1);

  const total = images.length;

  const toggleWishlist = () => setWishlisted(!wishlisted);
  const handleSlide = (index) => setCurrent(index + 1);

  return (
    <div className="rounded-[16px] overflow-hidden relative mb-4 font-['Poppins']">

      {/* Bootstrap Carousel */}
      <div id="imgCarousel" className="carousel slide" data-bs-ride="false">

        {/* Indicators */}
        <div className="carousel-indicators" style={{ bottom: "12px" }}>
          {images.map((_, index) => (
            <button
              key={index}
              type="button"
              data-bs-target="#imgCarousel"
              data-bs-slide-to={index}
              className={index === 0 ? "active" : ""}
              onClick={() => handleSlide(index)}
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                border: "none",
                background: index === 0 ? "#1dd1a1" : "rgba(255,255,255,0.55)",
                transition: "background 0.2s, transform 0.2s",
                padding: 0,
              }}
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
                style={{ width: "100%", height: "400px", objectFit: "cover", display: "block" }}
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
          onClick={() => setCurrent(current === 1 ? total : current - 1)}
          style={{
            width: "40px",
            height: "40px",
            background: "rgba(255,255,255,0.92)",
            borderRadius: "50%",
            top: "50%",
            transform: "translateY(-50%)",
            opacity: 1,
            margin: "0 12px",
            boxShadow: "0 3px 12px rgba(0,0,0,0.15)",
            transition: "background 0.2s",
          }}
        >
          <span
            className="carousel-control-prev-icon"
            style={{
              filter: "invert(48%) sepia(79%) saturate(476%) hue-rotate(118deg) brightness(90%)",
              width: "16px",
              height: "16px",
            }}
          />
        </button>

        {/* Next Button */}
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#imgCarousel"
          data-bs-slide="next"
          onClick={() => setCurrent(current === total ? 1 : current + 1)}
          style={{
            width: "40px",
            height: "40px",
            background: "rgba(255,255,255,0.92)",
            borderRadius: "50%",
            top: "50%",
            transform: "translateY(-50%)",
            opacity: 1,
            margin: "0 12px",
            boxShadow: "0 3px 12px rgba(0,0,0,0.15)",
            transition: "background 0.2s",
          }}
        >
          <span
            className="carousel-control-next-icon"
            style={{
              filter: "invert(48%) sepia(79%) saturate(476%) hue-rotate(118deg) brightness(90%)",
              width: "16px",
              height: "16px",
            }}
          />
        </button>

      </div>

      {/* Image Counter */}
      <div className="absolute bottom-[14px] right-[14px] bg-[rgba(0,0,0,0.48)] text-white text-[12px] font-medium px-3 py-1 rounded-[20px] z-10 pointer-events-none">
        <i className="fas fa-images mr-1"></i>
        {current} / {total}
      </div>

      {/* Wishlist Button */}
      <button
        onClick={toggleWishlist}
        title="Save to Wishlist"
        className={`absolute top-[14px] right-[14px] w-11 h-11 rounded-full border-none flex items-center justify-center cursor-pointer shadow-[0_3px_12px_rgba(0,0,0,0.18)] transition-[background,transform] duration-200 z-[5] hover:scale-110 ${
          wishlisted ? "bg-[#fff5f5]" : "bg-[rgba(255,255,255,0.92)]"
        }`}
      >
        <i
          className={`${wishlisted ? "fas" : "far"} fa-heart text-[18px] transition-[color,transform] duration-[250ms] ${
            wishlisted ? "text-[#ff6b6b] scale-[1.15]" : "text-[#b2bec3]"
          }`}
        ></i>
      </button>

    </div>
  );
};

export default ImageCarousel;
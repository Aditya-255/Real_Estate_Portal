import { useState } from "react";
import { ChevronLeft, ChevronRight, Heart, Images } from "lucide-react";

const ImageCarousel = ({ images = [], title = "" }) => {
  const [current, setCurrent] = useState(0);
  const [liked, setLiked] = useState(false);

  const prev = () => setCurrent((c) => (c - 1 + images.length) % images.length);
  const next = () => setCurrent((c) => (c + 1) % images.length);

  // If only 1 image, duplicate it for demo purposes
  const slides = images.length > 0 ? images : ["https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80"];

  return (
    <div className="relative rounded-2xl overflow-hidden bg-gray-100 w-full" style={{ height: "340px" }}>
      {/* Image */}
      <img
        src={slides[current]}
        alt={`${title} - ${current + 1}`}
        className="w-full h-full object-cover transition-opacity duration-300"
      />

      {/* Wishlist button */}
      <button
        onClick={() => setLiked(!liked)}
        className="absolute top-4 right-4 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform duration-200 z-10"
      >
        <Heart
          size={16}
          className={liked ? "text-green-500 fill-green-500" : "text-gray-400"}
        />
      </button>

      {/* Prev/Next arrows — only show if multiple images */}
      {slides.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md hover:scale-105 transition-transform z-10"
          >
            <ChevronLeft size={18} className="text-gray-700" />
          </button>
          <button
            onClick={next}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md hover:scale-105 transition-transform z-10"
          >
            <ChevronRight size={18} className="text-gray-700" />
          </button>
        </>
      )}

      {/* Counter badge */}
      <div className="absolute bottom-4 right-4 flex items-center gap-1.5 bg-black/50 text-white text-xs font-[Poppins] px-3 py-1.5 rounded-full backdrop-blur-sm">
        <Images size={13} />
        {current + 1} / {slides.length}
      </div>

      {/* Dot indicators */}
      {slides.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`rounded-full transition-all duration-200 ${
                i === current ? "w-5 h-2 bg-white" : "w-2 h-2 bg-white/50"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageCarousel;
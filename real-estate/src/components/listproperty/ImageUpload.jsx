import { useState } from "react";

const ImageUpload = () => {

  const [images, setImages] = useState([]);

  const handleChange = (e) => {
    const files = Array.from(e.target.files);
    setImages([...images, ...files]);
  };

  return (
    <div className="scard">

      <div className="scard-title">
        <i className="fas fa-images"></i> Property Images
      </div>

      <input
        type="file"
        multiple
        className="form-control"
        onChange={handleChange}
      />

      <div className="d-flex flex-wrap gap-2 mt-3">

        {images.map((img, i) => (
          <img
            key={i}
            src={URL.createObjectURL(img)}
            style={{
              width: "90px",
              height: "70px",
              objectFit: "cover",
              borderRadius: "8px"
            }}
          />
        ))}

      </div>

    </div>
  );
};

export default ImageUpload;
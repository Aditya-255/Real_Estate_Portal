import { useState } from "react";

const ImageUpload = () => {

  const [selectedFiles, setSelectedFiles] = useState([]);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setSelectedFiles((prev) => [...prev, ...files]);
  };

  const removeImage = (index) => {
    const updated = [...selectedFiles];
    updated.splice(index, 1);
    setSelectedFiles(updated);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    setSelectedFiles((prev) => [...prev, ...files]);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <div className="scard">

      <div className="scard-title">
        <i className="fas fa-images"></i> Property Images
      </div>

      <div
        className="upload-zone"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >

        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileChange}
        />

        <i className="fas fa-cloud-upload-alt"></i>

        <p className="mt-2">
          Drag & drop images here, or <span>browse files</span>
        </p>

        <p style={{ fontSize: "12px", marginTop: "4px" }}>
          JPG, PNG, WEBP — multiple allowed
        </p>

      </div>

      {/* Preview Grid */}
      <div id="previewGrid">

        {selectedFiles.map((file, index) => (
          <div className="preview-thumb" key={index}>

            <img
              src={URL.createObjectURL(file)}
              alt="preview"
            />

            <button
              type="button"
              className="remove-img"
              onClick={() => removeImage(index)}
            >
              <i className="fas fa-times"></i>
            </button>

          </div>
        ))}

      </div>

    </div>
  );
};

export default ImageUpload;
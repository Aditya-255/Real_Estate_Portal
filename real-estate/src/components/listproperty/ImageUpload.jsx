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

  const handleDragOver = (e) => e.preventDefault();

  return (
    <div className="bg-white rounded-[15px] p-6 shadow-[0_5px_20px_rgba(0,0,0,0.06)] mb-5">
      <div className="font-['Poppins'] text-[0.95rem] font-semibold mb-[18px] flex items-center gap-2 text-[#2d3436]">
        <i className="fas fa-images text-[#1dd1a1]"></i> Property Images
      </div>

      {/* upload-zone */}
      <div
        className="border-2 border-dashed border-[rgba(29,209,161,0.4)] rounded-[12px] bg-[rgba(29,209,161,0.03)] px-5 py-8 text-center cursor-pointer relative transition-[border-color,background] duration-200 hover:border-[#1dd1a1] hover:bg-[rgba(29,209,161,0.07)]"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileChange}
          className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
        />
        <i className="fas fa-cloud-upload-alt text-[2.2rem] text-[#1dd1a1] mb-[10px] block"></i>
        <p className="font-['Poppins'] text-[14px] text-[#636e72] m-0 mt-2">
          Drag & drop images here, or{" "}
          <span className="font-['Poppins'] text-[13px] text-[#1dd1a1] font-medium">browse files</span>
        </p>
        <p className="font-['Poppins'] text-[12px] text-[#636e72] m-0 mt-1">
          JPG, PNG, WEBP — multiple allowed
        </p>
      </div>

      {/* Preview Grid */}
      <div className="flex flex-wrap gap-[10px] mt-[14px]">
        {selectedFiles.map((file, index) => (
          <div key={index} className="w-[88px] h-[72px] rounded-[10px] overflow-hidden relative border-2 border-[#e9ecef]">
            <img src={URL.createObjectURL(file)} alt="preview" className="w-full h-full object-cover block" />
            <button
              type="button"
              onClick={() => removeImage(index)}
              className="absolute top-[3px] right-[3px] w-5 h-5 rounded-full bg-[rgba(0,0,0,0.55)] border-none cursor-pointer grid place-items-center text-white text-[9px]"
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
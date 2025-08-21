// src/components/ImageModal.jsx
import { useEffect } from "react";

const ImageModal = ({ image, onClose }) => {
  // Close modal on ESC key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl rounded-2xl bg-white p-6 shadow-lg">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 cursor-pointer text-xl font-bold text-gray-500 hover:text-gray-700"
        >
          ✕
        </button>

        {/* Image */}
        <img
          src={image.imageBase64}
          alt={image.title}
          className="mb-4 h-96 w-full rounded-lg object-contain"
        />

        {/* Details */}
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-gray-800">{image.title}</h2>
          {image.description && (
            <p className="text-gray-600">{image.description}</p>
          )}
          {image.date && (
            <p className="text-sm text-gray-500">Date: {image.date}</p>
          )}
          {image.category && (
            <p className="text-sm text-gray-500">Category: {image.category}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageModal;

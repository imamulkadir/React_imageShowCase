// src/components/ImageGrid.jsx
import ImageCard from "./ImageCard";

const ImageGrid = ({ images, onSelectImage }) => {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {images.map((img) => (
        <ImageCard key={img.id} image={img} onClick={onSelectImage} />
      ))}
    </div>
  );
};

export default ImageGrid;

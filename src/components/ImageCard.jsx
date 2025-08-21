// src/components/ImageCard.jsx
const ImageCard = ({ image, onClick }) => {
  return (
    <div
      onClick={() => onClick(image)}
      className="transform cursor-pointer overflow-hidden rounded-lg shadow-md transition duration-200 hover:scale-105"
    >
      <img
        src={image.imageBase64}
        alt={image.title}
        className="h-48 w-full object-cover"
      />
      <div className="bg-white p-3">
        <h3 className="truncate font-semibold text-gray-800">{image.title}</h3>
      </div>
    </div>
  );
};

export default ImageCard;

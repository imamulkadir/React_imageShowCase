// src/pages/Showcase.jsx
import { useEffect, useState } from "react";
import { getImages } from "../services/imageService";
import ImageGrid from "../components/ImageGrid";

const Showcase = ({ onSelectImage }) => {
  const [images, setImages] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(false);

  const fetchImages = async (category) => {
    try {
      setLoading(true);
      const data = await getImages(category);
      setImages(data);
    } catch (err) {
      console.error("Error fetching images:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImages(filter);
  }, [filter]);

  return (
    <div className="mx-auto max-w-6xl">
      {/* Filter Dropdown */}
      <div className="mb-4 flex justify-end">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-lg border px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
        >
          <option value="all">All</option>
          <option value="notes">Notes</option>
          <option value="coin">Coin</option>
        </select>
      </div>

      {/* Image Grid */}
      {loading ? (
        <p className="text-center text-gray-500">Loading images...</p>
      ) : images.length === 0 ? (
        <p className="text-center text-gray-500">No images found.</p>
      ) : (
        <ImageGrid images={images} onSelectImage={onSelectImage} />
      )}
    </div>
  );
};

export default Showcase;

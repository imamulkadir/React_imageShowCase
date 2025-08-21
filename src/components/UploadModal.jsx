// src/components/UploadModal.jsx
import { useState } from "react";
import useAuth from "../hooks/useAuth";
import { uploadImage } from "../services/imageService";

const UploadModal = ({ onClose }) => {
  const { user } = useAuth();

  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("notes");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError("Please select an image file.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const metadata = {
        title,
        description,
        date,
        category,
        userId: user?.uid,
      };

      // Upload to Firestore as Base64
      await uploadImage(file, metadata);

      // Reset form
      setFile(null);
      setTitle("");
      setDescription("");
      setDate("");
      setCategory("notes");

      onClose(); // close modal after success
    } catch (err) {
      console.error(err);
      setError("Failed to upload image. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-2xl bg-[#333] p-6 shadow-lg">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 cursor-pointer text-gray-50 hover:text-gray-300"
        >
          ✕
        </button>

        {user ? (
          <>
            <h2 className="mb-6 text-center text-2xl font-bold text-gray-50">
              Upload Image
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-gray-50">Image File</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setFile(e.target.files[0])}
                  required
                  className="w-full cursor-pointer rounded-lg border px-4 py-2 text-gray-50"
                />
              </div>

              <div>
                <label className="mb-1 block text-gray-50">Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-gray-50">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-lg border px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                  rows="3"
                />
              </div>

              <div>
                <label className="mb-1 block text-gray-50">Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="w-full cursor-pointer rounded-lg border px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-gray-50">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full cursor-pointer rounded-lg border px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                >
                  <option className="bg-[#333]" value="notes">
                    Notes
                  </option>
                  <option className="bg-[#333]" value="coin">
                    Coin
                  </option>
                </select>
              </div>

              {error && <p className="text-sm text-red-500">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full cursor-pointer rounded-lg bg-blue-500 py-2 font-semibold text-white transition hover:bg-blue-600 disabled:opacity-50"
              >
                {loading ? "Uploading..." : "Upload"}
              </button>
            </form>
          </>
        ) : (
          <div className="py-10 text-center">
            <h2 className="text-lg font-semibold text-gray-50">
              Please login to upload images.
            </h2>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadModal;

// src/components/Navbar.jsx
import useAuth from "../hooks/useAuth";

const Navbar = ({ onUploadClick, onLoginClick }) => {
  const { user, logout } = useAuth();

  return (
    <nav className="fixed top-0 right-0 left-0 z-50 bg-white shadow-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* Brand */}
        <h1 className="text-xl font-bold text-gray-700">Image Showcase</h1>

        {/* Buttons */}
        <div className="flex items-center gap-4">
          <button
            onClick={onUploadClick}
            className="cursor-pointer rounded-lg bg-blue-500 px-4 py-2 text-white transition hover:bg-blue-600"
          >
            Upload
          </button>

          {user ? (
            <button
              onClick={logout}
              className="cursor-pointer rounded-lg bg-red-500 px-4 py-2 text-white transition hover:bg-red-600"
            >
              Logout
            </button>
          ) : (
            <button
              onClick={onLoginClick}
              className="cursor-pointer rounded-lg bg-green-500 px-4 py-2 text-white transition hover:bg-green-600"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

// src/App.jsx
import { useState } from "react";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Showcase from "./pages/Showcase";
import LoginModal from "./components/LoginModal";
import UploadModal from "./components/UploadModal";
import ImageModal from "./components/ImageModal";

function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-50">
        {/* Navbar */}
        <Navbar
          onLoginClick={() => setIsLoginOpen(true)}
          onUploadClick={() => setIsUploadOpen(true)}
        />

        {/* Main Page */}
        <div className="px-4 pt-16">
          <Showcase onSelectImage={setSelectedImage} />
        </div>

        {/* Modals */}
        {isLoginOpen && <LoginModal onClose={() => setIsLoginOpen(false)} />}
        {isUploadOpen && <UploadModal onClose={() => setIsUploadOpen(false)} />}
        {selectedImage && (
          <ImageModal
            image={selectedImage}
            onClose={() => setSelectedImage(null)}
          />
        )}
      </div>
    </AuthProvider>
  );
}

export default App;

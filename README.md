# React Image Showcase

A simple **React + Firebase** web application for uploading, viewing, and sorting images. Users can log in with email/password, upload images with metadata, and filter them by category (`Notes` or `Coin`). Built with **Vite** and **TailwindCSS** for a fast, responsive UI.

---

## 🌐 Live Demo

_(Add your Vercel deployment link here)_

---

## 🛠 Technology Stack

- **Frontend:** React (Vite), TailwindCSS
- **State Management:** React Context API
- **Routing:** React Router
- **Authentication:** Firebase Authentication (email/password)
- **Database:** Firebase Firestore
- **Image Storage:** Firestore (Base64-encoded images)

---

## ⚡ Features

- **Login / Authentication:** Users can log in with email and password.
- **Image Upload:** Authenticated users can upload images with title, description, date, and category.
- **Sorting / Filtering:** Images can be filtered by `Notes` or `Coin`.
- **Responsive UI:** Grid layout for all images, works on desktop and mobile.
- **Modal View:** Click an image to see full-size view with details.
- **Protected Upload:** Only logged-in users can upload images.

---

## 📂 Folder Structure

```image-showcase/
│── public/
│── src/
│ ├── assets/ # Local images, icons, logos
│ ├── components/ # Navbar, UploadModal, LoginModal, ImageGrid, ImageCard, ImageModal
│ ├── context/ # AuthContext
│ ├── pages/ # Showcase
│ ├── services/ # firebaseConfig.js, imageService.js
│ ├── hooks/ # useAuth.js
│ ├── styles/ # Tailwind global styles
│ ├── App.jsx
│ ├── main.jsx
│── .env # Environment variables (not committed)
│── package.json
│── tailwind.config.js
│── vite.config.js
│── README.md
```

---

## ⚙️ Installation

1. **Clone the repo**

```bash
git clone https://github.com/imamulkadir/React_imageShowCase.git
cd React_imageShowCase
```

2. **Install dependencies**

```bash
npm install
```

3. **Configure Firebase**

- Create a Firebase project.
- Enable Firestore and Authentication (Email/Password).
- Add a .env file:

```ini
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

```

4. **Run locally**

```bash
npm run dev
```

## 🔒 Firestore Security Rules

```js
rules_version = '2';
service cloud.firestore {
    match /databases/{database}/documents {
        match /images/{imageId} {
            allow read: if true;
            allow create: if request.auth != null;
            allow update, delete: if request.auth != null && request.auth.uid == resource.data.userId;
        }
    }
}
```

## 🖼 Usage

- Click Login → enter your email and password.
- Click Upload Image → fill in the image details → upload.
- Uploaded images appear in the Showcase grid.
- Use the filter dropdown to sort images by category.
- Click any image to see a full-size modal view.

## 📦 Scripts

```bash
npm run dev # Start development server
npm run build # Build for production
npm run preview # Preview production build
```

## 📌 Notes

- Base64 images (`33% larger than actual file size`) are used to simplify Firestore storage (good for small projects).
- For larger apps, consider Firebase Storage + Firestore metadata.
- Environment variables must start with `VITE_` for Vite to read them.

## 🔗 Author

**Imamul Kadir** – [GitHub](https://github.com/imamulkadir)

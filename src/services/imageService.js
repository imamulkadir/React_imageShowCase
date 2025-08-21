// src/services/imageService.js
import { db } from "./firebaseConfig";
import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  where,
} from "firebase/firestore";

// Firestore collection reference
const imagesCollection = collection(db, "images");

/**
 * Convert a File to Base64 string
 * @param {File} file
 */
const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (err) => reject(err);
  });
};

/**
 * Upload an image with metadata to Firestore
 * @param {File} file - Image file
 * @param {Object} metadata - { title, description, date, category, userId }
 */
export const uploadImage = async (file, metadata) => {
  if (!file) throw new Error("No file provided");

  try {
    // Convert image to Base64
    const imageBase64 = await fileToBase64(file);

    // Save metadata + Base64 image to Firestore
    await addDoc(imagesCollection, {
      ...metadata,
      imageBase64,
      createdAt: new Date(),
    });

    return true;
  } catch (error) {
    console.error("Error uploading image to Firestore:", error);
    throw error;
  }
};

/**
 * Fetch all images
 * Optionally filter by category: "notes" | "coin"
 */
export const getImages = async (category = "all") => {
  try {
    let q;

    if (category === "all") {
      q = query(imagesCollection, orderBy("createdAt", "desc"));
    } else {
      q = query(
        imagesCollection,
        where("category", "==", category),
        orderBy("createdAt", "desc"),
      );
    }

    const snapshot = await getDocs(q);
    const images = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return images;
  } catch (error) {
    console.error("Error fetching images from Firestore:", error);
    throw error;
  }
};

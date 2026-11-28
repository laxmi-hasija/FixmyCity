const API_URL = import.meta.env.VITE_API_URL || "https://fixmycity-a6cs.onrender.com";

export const getImageUrl = (image) => {
  if (!image) return "";
  return image.startsWith("http") ? image : `${API_URL}${image}`;
};

export default API_URL;

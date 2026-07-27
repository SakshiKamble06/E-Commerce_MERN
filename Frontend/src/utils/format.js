export const formatINR = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value || 0);

// Product image paths from the backend are like "/uploads/products/xyz.png".
// In dev, Vite proxies /uploads to the backend (see vite.config.js).
// In production, prefix with VITE_API_URL if the API is on another origin.
export const resolveImage = (path) => {
  if (!path) return "https://via.placeholder.com/400x400?text=No+Image";
  if (path.startsWith("http")) return path;
  const base = import.meta.env.VITE_API_URL || "";
  return `${base}${path}`;
};

export const finalPrice = (product) => {
  if (!product) return 0;
  if (typeof product.finalPrice === "number") return product.finalPrice;
  const discount = product.discount || 0;
  return product.price - (product.price * discount) / 100;
};

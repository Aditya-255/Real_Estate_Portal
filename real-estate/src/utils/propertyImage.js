const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80";
const BACKEND_BASE_URL = "http://localhost:5000";

const resolveImageSource = (value) => {
  if (!value) return FALLBACK_IMAGE;

  if (Array.isArray(value)) {
    return resolveImageSource(value[0]);
  }

  if (typeof value !== "string") {
    return FALLBACK_IMAGE;
  }

  const trimmedValue = value.trim();

  if (!trimmedValue) return FALLBACK_IMAGE;

  if (trimmedValue.startsWith("[") || trimmedValue.startsWith("{")) {
    try {
      return resolveImageSource(JSON.parse(trimmedValue));
    } catch {
      return FALLBACK_IMAGE;
    }
  }

  if (
    trimmedValue.startsWith("http://") ||
    trimmedValue.startsWith("https://") ||
    trimmedValue.startsWith("data:")
  ) {
    return trimmedValue;
  }

  if (trimmedValue.startsWith("/uploads/properties/")) {
    return `${BACKEND_BASE_URL}${trimmedValue}`;
  }

  if (trimmedValue.startsWith("/")) {
    return `${BACKEND_BASE_URL}/uploads/properties/${trimmedValue.slice(1)}`;
  }

  return `${BACKEND_BASE_URL}/uploads/properties/${trimmedValue}`;
};

export const getPropertyImage = (property) =>
  resolveImageSource(
    property?.image || property?.images || property?.image_url || property?.cover_image
  );

export { FALLBACK_IMAGE };
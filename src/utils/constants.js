export const IMAGE_BASE_URL =
  "https://image.tmdb.org/t/p/";

export const getPosterUrl = (path) => {
  if (!path) return "/placeholder.png";

  return `${IMAGE_BASE_URL}w500${path}`;
};

export const getBackdropUrl = (path) => {
  if (!path) return "";

  return `${IMAGE_BASE_URL}original${path}`;
};
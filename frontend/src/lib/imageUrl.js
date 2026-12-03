export function toDisplayImageUrl(value) {
  if (typeof value !== "string") return "";

  const imageUrl = value.trim();
  if (!/^https?:\/\/drive\.google\.com\//i.test(imageUrl)) return imageUrl;

  const fileId =
    imageUrl.match(/\/file\/d\/([^/?#]+)/i)?.[1] ||
    imageUrl.match(/[?&]id=([^&#]+)/i)?.[1];

  return fileId
    ? `https://drive.google.com/thumbnail?id=${encodeURIComponent(fileId)}&sz=w1600`
    : imageUrl;
}

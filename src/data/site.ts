export const site = {
  name: "Alisa Lamina",
  role: "Management and Artificial Intelligence",
  email: "laminaalisa@gmail.com",
  linkedin: "",
  cv: "/about/alisa-lamina-cv.pdf",
  github: "https://github.com/allisala",
  year: 2026,
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
};

export function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isHttpUrl(value: string) {
  try {
    const url = new URL(value.trim());
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

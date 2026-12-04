// Copy for this page lives in messages/{en,ar}.json under "about.certifications";
// this file keeps only what translations can't hold — image paths and layout
// hints — indexed to line up with the matching messages array by position.
export const certificationsData = {
  banner: {
    backgroundImage: "/images/faden/banner-certifications.webp",
  },

  isoCertifications: {
    items: [
      {
        image: "/images/faden/cert-iso-9001-badge.webp",
        fullImage: "/images/faden/cert-iso-9001-full-2.webp",
      },
      {
        image: "/images/faden/cert-iso-14001-badge.webp",
        fullImage: "/images/faden/cert-iso-14001-full.webp",
      },
      {
        image: "/images/faden/cert-iso-45001-badge.webp",
        fullImage: "/images/faden/cert-iso-45001-full-2.webp",
      },
    ],
  },

  otherCertifications: {
    items: [
      // Row 1 - Landscape (wide certificates)
      { orientation: "landscape", image: "/images/faden/cert-other-1.webp", fullImage: "/images/faden/cert-other-1.webp" },
      { orientation: "landscape", image: "/images/faden/cert-other-2.webp", fullImage: "/images/faden/cert-other-2.webp" },
      { orientation: "landscape", image: "/images/faden/cert-other-3.webp", fullImage: "/images/faden/cert-other-3.webp" },
      // Row 2+ - Portrait (tall certificates)
      { orientation: "portrait", image: "/images/faden/cert-other-4.webp", fullImage: "/images/faden/cert-other-4.webp" },
      { orientation: "portrait", image: "/images/faden/cert-other-5.webp", fullImage: "/images/faden/cert-other-5.webp" },
      { orientation: "portrait", image: "/images/faden/cert-other-6.webp", fullImage: "/images/faden/cert-other-6.webp" },
      { orientation: "portrait", image: "/images/faden/cert-other-7.webp", fullImage: "/images/faden/cert-other-7.webp" },
      { orientation: "portrait", image: "/images/faden/cert-other-8.webp", fullImage: "/images/faden/cert-other-8.webp" },
    ],
  },
};

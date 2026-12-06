// The certifications record as the sections draw it.
//
// Shared by the page (from the API) and the dashboard preview (from a draft
// the editor posts), so it stays free of server-only imports. It is also
// safe to run twice: the page normalises once on the server, and the preview
// normalises again whatever it is handed.

const text = (value) => (typeof value === "string" ? value : "");

const items = (list, shape) =>
  Array.isArray(list) ? list.filter(Boolean).map(shape) : [];

export function normalizeCertifications(raw) {
  const data = raw ?? {};
  const banner = data.banner ?? {};
  const intro = data.intro ?? {};
  const iso = data.iso ?? {};
  const other = data.other ?? {};

  return {
    banner: {
      title: text(banner.title),
      subtitle: text(banner.subtitle),
      // The API stores it as `image`, like every other record's picture;
      // `backgroundImage` is what PageBanner takes.
      backgroundImage: text(banner.image || banner.backgroundImage),
    },
    intro: {
      eyebrow: text(intro.eyebrow),
      subtitle: text(intro.subtitle),
      body: text(intro.body),
    },
    iso: {
      eyebrow: text(iso.eyebrow),
      subtitle: text(iso.subtitle),
      items: items(iso.items, (item) => ({
        image: text(item.image),
        // A certificate with no full-size scan opens its badge instead.
        fullImage: text(item.fullImage || item.image),
        title: text(item.title),
        description: text(item.description),
      })),
    },
    other: {
      eyebrow: text(other.eyebrow),
      subtitle: text(other.subtitle),
      items: items(other.items, (item) => ({
        image: text(item.image),
        fullImage: text(item.fullImage || item.image),
        title: text(item.title),
        orientation: item.orientation === "portrait" ? "portrait" : "landscape",
      })),
    },
  };
}

const locations = [
  { label: "San Francisco", position: [37.7749, -122.4194], terms: ["san francisco"] },
  { label: "Vienna", position: [48.2082, 16.3738], terms: ["vienna"] },
  { label: "Santa Barbara", position: [34.4208, -119.6982], terms: ["santa barbara"] },
  { label: "La Jolla", position: [32.8328, -117.2713], terms: ["la jolla"] },
  { label: "San Diego", position: [32.7157, -117.1611], terms: ["san diego"] },
  { label: "Seattle", position: [47.6062, -122.3321], terms: ["seattle"] },
  { label: "Montreal", position: [45.5019, -73.5674], terms: ["montreal"] },
  { label: "Joshua Tree", position: [33.8734, -115.901], terms: ["joshua tree"] },
  { label: "Lake Louise", position: [51.4254, -116.1773], terms: ["lac louise", "lake louise"] },
  { label: "Banff National Park", position: [51.4968, -115.9281], terms: ["banff national park"] },
  { label: "Banff", position: [51.1784, -115.5708], terms: ["banff"] },
  { label: "Olympic National Park", position: [47.969, -123.498], terms: ["olympic national park"] },
  { label: "Palm Springs", position: [33.8303, -116.5453], terms: ["palm springs"] },
  { label: "Solvang", position: [34.5958, -120.1376], terms: ["solvang"] },
  { label: "Nazaré", position: [39.6012, -9.071], terms: ["nazare", "nazaré"] },
  { label: "Switzerland", position: [46.8182, 8.2275], terms: ["switzerland"] },
  { label: "Ireland", position: [53.1424, -7.6921], terms: ["ireland"] },
  { label: "Portugal", position: [39.3999, -8.2245], terms: ["portugal"] },
  { label: "Knott's Berry Farm", position: [33.8442, -118.0009], terms: ["knott's berry farm"] },
  { label: "California", position: [36.7783, -119.4179], terms: ["california"] },
  { label: "Washington", position: [47.7511, -120.7401], terms: ["washington"] },
  { label: "Canada", position: [56.1304, -106.3468], terms: ["canada"] },
  { label: "United States", position: [39.8283, -98.5795], terms: ["usa", "united states"] },
];

export function getPhotoYear(photo) {
  const yearTag = (photo.tags || []).find((tag) => /^\d{4}$/.test(String(tag)));
  return yearTag ? Number(yearTag) : null;
}

export function getPhotoLocation(photo) {
  const searchableText = [photo.name, ...(photo.tags || [])]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  return locations.find(({ terms }) =>
    terms.some((term) => searchableText.includes(term)),
  ) ?? null;
}

export function getPhotoCamera(photo) {
  return (photo.tags || []).find((tag) =>
    /(iphone|sony|canon|nikon|fujifilm|fuji|camera)/i.test(tag),
  ) ?? null;
}

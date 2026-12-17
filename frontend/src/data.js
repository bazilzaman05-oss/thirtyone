import look01 from "./assets/look-01.jpg";
import look02 from "./assets/look-02.jpg";
import look03 from "./assets/look-03.jpg";
import look04 from "./assets/look-04.jpg";
import look05 from "./assets/look-05.jpg";

export const categories = [
  {
    slug: "casual", name: "Casual", number: "01", image: look01,
    subtitle: "Made for the in-between moments.",
    description: "Easy silhouettes, soft layers, and considered details. Clothing that moves through everyday life with you.",
    pieces: [
      ["Relaxed cotton tee", 1290, "Ivory / Charcoal"],
      ["Everyday overshirt", 2290, "Black / Stone"],
      ["Wide-leg cotton pant", 2490, "Sand / Black"],
      ["Essential layer", 1990, "Off-white / Grey"],
    ],
  },
  {
    slug: "formal", name: "Formal", number: "02", image: look02,
    subtitle: "Structure without stiffness.",
    description: "Modern tailoring with a relaxed point of view. Clean shapes for days that call for a little more intention.",
    pieces: [
      ["Tailored blazer", 4990, "Charcoal / Black"],
      ["Classic poplin shirt", 2190, "White / Stone"],
      ["Straight tailored trouser", 2890, "Black / Grey"],
      ["Minimalist waistcoat", 2590, "Charcoal / Cream"],
    ],
  },
  {
    slug: "street", name: "Street", number: "03", image: look03,
    subtitle: "Unscripted, unapologetic.",
    description: "Oversized proportions, everyday attitude, and silhouettes inspired by movement and the city.",
    pieces: [
      ["Boxy heavyweight tee", 1590, "Washed black / White"],
      ["Utility cargo trouser", 2990, "Black / Olive"],
      ["Oversized shirt", 2390, "Charcoal / Ivory"],
      ["Afterhours hoodie", 3290, "Black / Ash"],
    ],
  },
  {
    slug: "tribe", name: "Tribe", number: "04", image: look04,
    subtitle: "Individuality, together.",
    description: "An expressive edit for people who dress on their own terms. An evolving collection with a shared point of view.",
    pieces: [
      ["Draped statement top", 2490, "Black / Ecru"],
      ["Fluid wide-leg trouser", 2990, "Ink / Cream"],
      ["Textured longline layer", 3690, "Black / Sand"],
      ["Studio wrap", 1890, "Charcoal / Stone"],
    ],
  },
  {
    slug: "essentials", name: "Essentials", number: "05", image: look05,
    subtitle: "The pieces that stay.",
    description: "Quiet staples, refined through repetition. A foundation for whatever comes next.",
    pieces: [
      ["Signature oversized tee", 1490, "Ivory / Black"],
      ["Everyday zip layer", 2990, "Charcoal / Stone"],
      ["Relaxed daily pant", 2290, "Black / Cream"],
      ["Core cotton shirt", 1990, "White / Black"],
    ],
  },
];

// Temporary sample catalog. Replace these records and images with your Django API later.
export const products = categories.flatMap((category) =>
  category.pieces.map(([name, price, colors], index) => ({
    id: `${category.slug}-${index + 1}`,
    category: category.slug,
    categoryName: category.name,
    name,
    price,
    colors,
    sizes: ["S", "M", "L", "XL"],
    image: category.image,
  }))
);

export const money = (value) => `₹${value.toLocaleString("en-IN")}`;

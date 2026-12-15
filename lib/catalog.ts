export const categories = [
  "Scratchers",
  "Loungers",
  "Beds",
  "Interactive",
] as const;
export type Product = {
  id: number;
  code: string;
  name: string;
  category: (typeof categories)[number];
  description: string;
};

const entries: [number, string, string, Product["category"], string][] = [
  [
    1,
    "MB001",
    "Contour Scratcher",
    "Scratchers",
    "A long, low scratching surface with a gentle dip in the middle and flared ends for stretching out.",
  ],
  [
    2,
    "MB002",
    "Staircase Scratcher",
    "Scratchers",
    "An inclined scratching ramp with a stepped side, giving curious paws a choice of heights.",
  ],
  [
    3,
    "MB003",
    "Classic Lounger",
    "Loungers",
    "A broad, shallow curve with a little rise at either end for cats who like a headrest.",
  ],
  [
    4,
    "MB004",
    "Crescent Lounger",
    "Loungers",
    "An upward curve at both ends cradles a curled-up cat, with space to scratch along the arc.",
  ],
  [
    5,
    "MB005",
    "Wave Scratcher",
    "Scratchers",
    "A flowing S-shaped board for cats who alternate between a long stretch and a low scratch.",
  ],
  [
    6,
    "MB006",
    "Sofa Lounger",
    "Loungers",
    "A flat scratching surface between two rolled arms makes a miniature sofa for afternoon naps.",
  ],
  [
    7,
    "MB007",
    "Bridge Lounger",
    "Loungers",
    "A shallow suspended curve on two rounded supports gives your cat a raised resting spot.",
  ],
  [
    8,
    "MB008",
    "Everyday Scratcher",
    "Scratchers",
    "A straight rectangular board with a flat top for cats who scratch close to the ground.",
  ],
  [
    9,
    "MB09",
    "Flat Mat Scratcher",
    "Scratchers",
    "A broad, low-profile mat with a level surface for stretching and scratching in any direction.",
  ],
  [
    10,
    "MB10",
    "Ripple Scratcher",
    "Scratchers",
    "A wide board with subtle contours across the top, made for a full-body stretch.",
  ],
  [
    11,
    "MB11",
    "Deckchair Lounger",
    "Loungers",
    "A flat seat with an angled back gives your cat a choice between scratching flat and reaching up.",
  ],
  [
    12,
    "MB12",
    "Double Wave Scratcher",
    "Scratchers",
    "Two shallow dips and a ridge down the middle give paws a change of angle along the board.",
  ],
  [
    13,
    "MB13",
    "Slope Scratcher",
    "Scratchers",
    "A wedge with a continuous sloping surface, ideal for a scratch with front paws raised.",
  ],
  [
    14,
    "MB14",
    "Hammock Lounger",
    "Loungers",
    "A deep, sweeping curve on a flat base gives cats a place to settle after a scratch.",
  ],
  [
    15,
    "MB009",
    "Loop Scratcher",
    "Scratchers",
    "A rounded loop with a sloping front and an open centre for inquisitive paws.",
  ],
  [
    16,
    "MB010",
    "Chaise Lounger",
    "Loungers",
    "A long sculpted seat with an elevated back and an opening that follows the curve underneath.",
  ],
  [
    17,
    "MB011",
    "Bow Tie Lounger",
    "Loungers",
    "An angular, open-sided lounger with a dip in the centre for your cat to settle into.",
  ],
  [
    18,
    "MB012",
    "Infinity Lounger",
    "Loungers",
    "Two rounded ends and a sweeping waist form a generous perch for scratching, stretching and snoozing.",
  ],
  [
    19,
    "MBB04",
    "Oval Nest Bed",
    "Beds",
    "A long oval bed with a continuous raised rim for cats who like to tuck themselves in.",
  ],
  [
    20,
    "MBB06",
    "Round Nest Bed",
    "Beds",
    "A circular bed with a gently recessed centre, shaped for cats who sleep in a tight curl.",
  ],
  [
    21,
    "MBB07",
    "Box Bed",
    "Beds",
    "A rectangular bed with high sides and a flat cardboard floor for the cat who always claims the box.",
  ],
  [
    22,
    "MBB08",
    "Corner Bed",
    "Beds",
    "A flat, open sleeping space framed by higher corners and lowered sides.",
  ],
  [
    23,
    "MBB09",
    "Tray Bed",
    "Beds",
    "Two raised edges frame an open-ended resting surface that cats can walk onto from either end.",
  ],
  [
    24,
    "MBI01",
    "Play Track Scratcher",
    "Interactive",
    "A flat scratch pad with a raised end and a ball to bat between stretches.",
  ],
  [
    25,
    "MBI02",
    "Twin Play Scratcher",
    "Interactive",
    "A curved scratching surface with a ball at each end for a little play between naps.",
  ],
];
export const products: Product[] = entries.map(
  ([id, code, name, category, description]) => ({
    id,
    code,
    name,
    category,
    description,
  }),
);

export const featured = [18, 20, 2, 25].map((id) =>
  products.find((item) => item.id === id)!,
);
export const productUrl = (p: Product) => "/products/" + p.code.toLowerCase();
export function findProducts(query: string, category = "All") {
  const term = query.trim().toLowerCase();
  return products.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      [p.name, p.category, p.code].some((s) => s.toLowerCase().includes(term)),
  );
}

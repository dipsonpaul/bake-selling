import type { Cake } from "@/lib/types";

export const ORDER_DEADLINE = "2026-12-20";

export const CONTACT_PHONES = [
  { label: "73062 02195", href: "tel:7306202195" },
  { label: "74168 58325", href: "tel:7416858325" },
] as const;

export const cakes: Cake[] = [
  {
    id: "plum-800",
    name: "Plum Cake 800g",
    description: "Classic Christmas plum cake in an 800g pack.",
    price: 480,
    serves: "800g",
    flavor: "Plum",
    image: "/cakes/plum-box.jpg",
    popular: true,
  },
  {
    id: "plum-400",
    name: "Plum Cake 400g",
    description: "Festive plum cake in a handy 400g pack.",
    price: 245,
    serves: "400g",
    flavor: "Plum",
    image: "/cakes/plum-box.jpg",
  },
  {
    id: "supreme-plum-tin",
    name: "Supreme Plum Tin",
    description: "Premium supreme plum cake packed in a gift tin.",
    price: 940,
    serves: "Tin",
    flavor: "Supreme Plum",
    image: "/cakes/supreme-plum.jpg",
    popular: true,
  },
  {
    id: "rich-plum-tin",
    name: "Rich Plum Tin",
    description: "Rich plum cake in a festive tin for Christmas sharing.",
    price: 890,
    serves: "Tin",
    flavor: "Rich Plum",
    image: "/cakes/rich-plum.jpg",
    popular: true,
  },
  {
    id: "date-carrot-800",
    name: "Date & Carrot Cake 800g",
    description: "Soft date and carrot Christmas cake, 800g pack.",
    price: 500,
    serves: "800g",
    flavor: "Date & Carrot",
    image: "/cakes/date-carrot.jpg",
  },
  {
    id: "date-carrot-400",
    name: "Date & Carrot Cake 400g",
    description: "Date and carrot cake in a smaller 400g pack.",
    price: 255,
    serves: "400g",
    flavor: "Date & Carrot",
    image: "/cakes/date-carrot.jpg",
  },
];

export function getCake(id: string) {
  return cakes.find((cake) => cake.id === id);
}

export function isOrderingOpen(today = new Date()) {
  const deadline = new Date(`${ORDER_DEADLINE}T23:59:59+05:30`);
  return today.getTime() <= deadline.getTime();
}

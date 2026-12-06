import type { Cake } from "@/lib/types";

export const cakes: Cake[] = [
  {
    id: "cocoa-bloom",
    name: "Cocoa Bloom",
    description: "Dark chocolate sponge with ganache and roasted hazelnut crunch.",
    price: 1499,
    serves: "8–10",
    flavor: "Chocolate",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80",
    popular: true,
  },
  {
    id: "ruby-velvet",
    name: "Ruby Velvet",
    description: "Soft red velvet layers with cream cheese frosting and berry glaze.",
    price: 1699,
    serves: "10–12",
    flavor: "Red Velvet",
    image:
      "https://images.unsplash.com/photo-1616541823729-00fe5bb4d8c0?auto=format&fit=crop&w=1200&q=80",
    popular: true,
  },
  {
    id: "vanilla-cloud",
    name: "Vanilla Cloud",
    description: "Madagascar vanilla cake with whipped cream and fresh fruit.",
    price: 1299,
    serves: "8–10",
    flavor: "Vanilla",
    image:
      "https://images.unsplash.com/photo-1464349095439-e68fc772b17a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "mango-lata",
    name: "Mango Lata",
    description: "Alphonso mango mousse over light sponge with pistachio dust.",
    price: 1599,
    serves: "8–10",
    flavor: "Mango",
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1200&q=80",
    popular: true,
  },
  {
    id: "black-forest",
    name: "Black Forest",
    description: "Classic cherry-soaked chocolate layers with kirsch cream.",
    price: 1549,
    serves: "10–12",
    flavor: "Chocolate Cherry",
    image:
      "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "butterscotch-crisp",
    name: "Butterscotch Crisp",
    description: "Caramel sponge with butterscotch sauce and toasted cashews.",
    price: 1399,
    serves: "8–10",
    flavor: "Butterscotch",
    image:
      "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=1200&q=80",
  },
];

export function getCake(id: string) {
  return cakes.find((cake) => cake.id === id);
}

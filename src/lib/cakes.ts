import type { Cake } from "@/lib/types";

export const cakes: Cake[] = [
  {
    id: "cocoa-bloom",
    name: "Cocoa Bloom",
    description: "Dark chocolate sponge with ganache and roasted hazelnut crunch.",
    price: 1499,
    serves: "8–10",
    flavor: "Chocolate",
    image: "/cakes/cocoa.jpg",
    popular: true,
  },
  {
    id: "ruby-velvet",
    name: "Ruby Velvet",
    description: "Soft red velvet layers with cream cheese frosting and berry glaze.",
    price: 1699,
    serves: "10–12",
    flavor: "Red Velvet",
    image: "/cakes/ruby.jpg",
    popular: true,
  },
  {
    id: "vanilla-cloud",
    name: "Vanilla Cloud",
    description: "Madagascar vanilla cake with whipped cream and fresh fruit.",
    price: 1299,
    serves: "8–10",
    flavor: "Vanilla",
    image: "/cakes/vanilla.jpg",
  },
  {
    id: "mango-lata",
    name: "Mango Lata",
    description: "Alphonso mango mousse over light sponge with pistachio dust.",
    price: 1599,
    serves: "8–10",
    flavor: "Mango",
    image: "/cakes/mango.jpg",
    popular: true,
  },
  {
    id: "black-forest",
    name: "Black Forest",
    description: "Classic cherry-soaked chocolate layers with kirsch cream.",
    price: 1549,
    serves: "10–12",
    flavor: "Chocolate Cherry",
    image: "/cakes/black-forest.jpg",
  },
  {
    id: "butterscotch-crisp",
    name: "Butterscotch Crisp",
    description: "Caramel sponge with butterscotch sauce and toasted cashews.",
    price: 1399,
    serves: "8–10",
    flavor: "Butterscotch",
    image: "/cakes/butterscotch.jpg",
  },
];

export function getCake(id: string) {
  return cakes.find((cake) => cake.id === id);
}

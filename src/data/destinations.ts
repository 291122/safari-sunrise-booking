import type { Destination } from "./types";
import mara from "@/assets/p-mara-migration.jpg";
import amboseli from "@/assets/p-amboseli.jpg";
import nairobi from "@/assets/p-nairobi-park.jpg";
import diani from "@/assets/coast-diani.jpg";
import lamu from "@/assets/p-lamu.jpg";
import mtKenya from "@/assets/mountain-kenya.jpg";
import tsavo from "@/assets/p-land-cruiser.jpg";

export const destinations: Destination[] = [
  { id: "maasai-mara", name: "Maasai Mara", region: "savannah", lat: -1.49, lng: 35.14, image: mara, blurb: "Big cats, the Great Migration and endless golden plains." },
  { id: "amboseli", name: "Amboseli", region: "savannah", lat: -2.65, lng: 37.26, image: amboseli, blurb: "Elephant herds beneath the snows of Kilimanjaro." },
  { id: "tsavo", name: "Tsavo", region: "savannah", lat: -2.98, lng: 38.47, image: tsavo, blurb: "Red-earth wilderness, Kenya's largest national park." },
  { id: "nairobi", name: "Nairobi", region: "city", lat: -1.29, lng: 36.82, image: nairobi, blurb: "The only capital with lions on its doorstep." },
  { id: "mount-kenya", name: "Mount Kenya", region: "mountains", lat: -0.15, lng: 37.31, image: mtKenya, blurb: "Glaciers, giant groundsels and Africa's second summit." },
  { id: "diani", name: "Diani Beach", region: "coast", lat: -4.28, lng: 39.59, image: diani, blurb: "Powder-white sand, coral reefs and dhow sunsets." },
  { id: "lamu", name: "Lamu", region: "coast", lat: -2.27, lng: 40.9, image: lamu, blurb: "A car-free Swahili island town, unchanged for centuries." },
];

export function getDestination(id: string) {
  return destinations.find((d) => d.id === id);
}

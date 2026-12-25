import type {Product} from "../types/product";
import wellnessImage  from "../components/Hero/wellness.jpg";

export const products : Product[] = [];
products.push(
    {
    id: 1,
    name: "Vitamin C",
    description: "Orange-flavoured chewable tablets, 60 per bottle.",
    priceInCents: 1299,
    imageUrl: wellnessImage,
    inStock: true,
  },
  {
    id: 2,
    name: "Vitamin D3",
    description: "A bottle of 90 small softgels.",
    priceInCents: 1499,
    imageUrl: wellnessImage,
    inStock: true,
  },
  {
    id: 3,
    name: "Omega-3",
    description: "Fish oil softgels, 60 per bottle.",
    priceInCents: 2199,
    imageUrl: wellnessImage,
    inStock: false,
  },
  {
    id: 4,
    name: "Magnesium",
    description: "Magnesium glycinate capsules, 120 per bottle.",
    priceInCents: 1899,
    imageUrl: wellnessImage,
    inStock: true,
  }
)

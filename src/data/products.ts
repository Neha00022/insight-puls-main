import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

export const products: Product[] = [
  {
    id: "leather-crossbody",
    name: "Heritage Crossbody Bag",
    price: 185,
    description: "Hand-stitched full-grain leather crossbody bag with adjustable strap and brass hardware. Crafted by artisans using traditional techniques passed down through generations.",
    image: product1,
    category: "Accessories",
  },
  {
    id: "ceramic-mug",
    name: "Terracotta Mug",
    price: 34,
    description: "Matte-finished ceramic mug in warm terracotta. Each piece is hand-thrown and kiln-fired, making every mug subtly unique. 12oz capacity.",
    image: product2,
    category: "Home",
  },
  {
    id: "wool-scarf",
    name: "Merino Wool Scarf",
    price: 92,
    description: "Luxuriously soft 100% merino wool scarf in charcoal. Lightweight yet warm, with hand-finished fringe edges. Made in Scotland.",
    image: product3,
    category: "Accessories",
  },
  {
    id: "brass-lamp",
    name: "Arc Desk Lamp",
    price: 248,
    description: "Solid brass desk lamp with an elegant arc design. Adjustable head for directed lighting. Warm ambient glow for focused work.",
    image: product4,
    category: "Home",
  },
  {
    id: "linen-journal",
    name: "Linen Journal",
    price: 42,
    description: "Natural linen-bound journal with leather tie closure. 192 pages of premium cream paper, perfect for sketching or writing.",
    image: product5,
    category: "Stationery",
  },
  {
    id: "glass-carafe",
    name: "Glass Carafe",
    price: 56,
    description: "Hand-blown borosilicate glass carafe with natural cork stopper. 1L capacity. Elegant silhouette for water, wine, or juice.",
    image: product6,
    category: "Home",
  },
];

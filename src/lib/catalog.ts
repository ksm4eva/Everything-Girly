import sabrina from '@/assets/sabrina.asset.json';
import brielle from '@/assets/brielle.asset.json';
import naomi from '@/assets/naomi.asset.json';

export type Product = { id: string; name: string; category: string; price: number; rating: string; tag: string; glyph: string; bg: string; currency?: string; size?: string; image?: string };
/**
 * Scalable Catalog & Configuration Data for Everything Girly.
 * Adding a new category, product, or demo order here automatically updates
 * the navigation bar, category grid, filter pills, product cards, and footer
 * without modifying any HTML or layout code.
 */
export const catalog = {
  categories: [
    { id: "fashion", name: "Fashion", glyph: "F", color: "#f6dce4", count: "42 items" },
    { id: "beauty", name: "Beauty", glyph: "B", color: "#f7e3d4", count: "36 items" },
    { id: "jewelry", name: "Jewelry", glyph: "J", color: "#f3ebd6", count: "28 items" },
    { id: "bags", name: "Bags", glyph: "G", color: "#e8dff0", count: "19 items" },
    { id: "skincare", name: "Skincare", glyph: "S", color: "#dcece5", count: "24 items" },
    { id: "lifestyle", name: "Lifestyle", glyph: "L", color: "#e4e7f5", count: "31 items" }
  ],

  products: [
    { id: "fashion-sabrina", name: "Sabrina", category: "fashion", price: 220, currency: "GHS", size: "Small", image: sabrina.url, rating: "", tag: "", glyph: "S", bg: "" },
    { id: "fashion-brielle", name: "Brielle", category: "fashion", price: 205, currency: "GHS", size: "Medium", image: brielle.url, rating: "", tag: "", glyph: "B", bg: "" },
    { id: "fashion-naomi", name: "Naomi", category: "fashion", price: 235, currency: "GHS", size: "Large", image: naomi.url, rating: "", tag: "", glyph: "N", bg: "" },
    {
      id: "p1",
      name: "Silk Satin Slip Dress",
      category: "fashion",
      price: 58.0,
      rating: "4.9",
      tag: "Bestseller",
      glyph: "SD",
      bg: "linear-gradient(145deg, #f9e4ea, #ecc4d1)"
    },
    {
      id: "p2",
      name: "Cloud Kiss Lip Gloss Set",
      category: "beauty",
      price: 26.0,
      rating: "4.8",
      tag: "New",
      glyph: "LG",
      bg: "linear-gradient(145deg, #fce8dc, #f1cbb8)"
    },
    {
      id: "p3",
      name: "Dainty Gold Layered Necklace",
      category: "jewelry",
      price: 34.0,
      rating: "4.9",
      tag: "Gift Pick",
      glyph: "GN",
      bg: "linear-gradient(145deg, #f8f1df, #ead9b5)"
    },
    {
      id: "p4",
      name: "Quilted Pearl Mini Tote",
      category: "bags",
      price: 64.0,
      rating: "4.7",
      tag: "Limited",
      glyph: "MT",
      bg: "linear-gradient(145deg, #efe7f6, #dac9e8)"
    },
    {
      id: "p5",
      name: "Rosewater Glow Serum",
      category: "skincare",
      price: 32.0,
      rating: "5.0",
      tag: "Trending",
      glyph: "RS",
      bg: "linear-gradient(145deg, #e2f2eb, #c5e3d6)"
    },
    {
      id: "p6",
      name: "Satin Bow Claw Clip Trio",
      category: "lifestyle",
      price: 18.0,
      rating: "4.8",
      tag: "Value",
      glyph: "BC",
      bg: "linear-gradient(145deg, #e8ebf8, #cfd5ee)"
    },
    {
      id: "p7",
      name: "Soft Knit Cardigan",
      category: "fashion",
      price: 49.0,
      rating: "4.9",
      tag: "New",
      glyph: "KC",
      bg: "linear-gradient(145deg, #f7e6ea, #e8c9d2)"
    },
    {
      id: "p8",
      name: "Velvet Blush Duo Compact",
      category: "beauty",
      price: 29.0,
      rating: "4.8",
      tag: "Bestseller",
      glyph: "VB",
      bg: "linear-gradient(145deg, #fae2e0, #edc0bc)"
    }
  ] as Product[],

  demoOrders: {
    "EG-1042": {
      id: "EG-1042",
      status: "Out for delivery",
      eta: "Arriving today by 6:00 PM",
      step: 3,
      steps: ["Placed", "Packed", "Out for delivery", "Delivered"]
    },
    "EG-2089": {
      id: "EG-2089",
      status: "Ready for pickup",
      eta: "Downtown Boutique — Ready now",
      step: 2,
      steps: ["Placed", "Prepared", "Ready", "Picked up"]
    }
  }
};


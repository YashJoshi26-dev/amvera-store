
export type Banner = {
  id: string;
  eyebrow: string;
  title: string;
  highlight: string;
  href: string;
  image: string;
  imageAlt: string;
};

export const BANNERS: Banner[] = [
  {
    id: "b1",
    eyebrow: "Dry Fruits & Seeds",
    title: "Up to",
    highlight: "15% OFF",
    href: "/category/dry-fruits-seeds",
    image: "/images/banners/AMVERA%20Dry%20Fruits%20Still%20Life.png",
    imageAlt: "AMVERA premium dry fruits and seeds collection",
  },
  {
    id: "b2",
    eyebrow: "Masala & Spices",
    title: "Farm fresh, pure",
    highlight: "Flat 10% OFF",
    href: "/category/masala-spices",
    image: "/images/banners/Premium%20Seeds_%20Green%20and%20Gold%20Still%20Life.png",
    imageAlt: "AMVERA premium seeds and spices collection",
  },
  {
    id: "b3",
    eyebrow: "Festive Gifting",
    title: "Premium hampers from",
    highlight: "₹999",
    href: "/category/super-deals",
    image: "/images/banners/AMVERA%20Nuts%20%26%20Spices%20Still%20Life%20(1).png",
    imageAlt: "AMVERA premium nuts and spices collection",
  },
];

import { SITE } from "@/config/site";
import {
  EXTRA_DISCOUNT_MIN,
  EXTRA_DISCOUNT_RATE,
  FREE_SHIPPING_MIN,
  SHIPPING_FEE,
} from "@/lib/pricing";

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: "How long does delivery take?",
    a: `Orders are dispatched within ${SITE.dispatchDays} business days and usually reach you in ${SITE.deliveryDays} days across India.`,
  },
  {
    q: "What are the shipping charges?",
    a: `Shipping is free on orders of ₹${FREE_SHIPPING_MIN} and above. Below that, a flat fee of ₹${SHIPPING_FEE} applies.`,
  },
  {
    q: "Do you offer Cash on Delivery?",
    a: "Yes, Cash on Delivery is available on all orders. Online payment options such as UPI, cards and netbanking are coming soon.",
  },
  {
    q: "Is there any discount on bigger orders?",
    a: `Orders of ₹${EXTRA_DISCOUNT_MIN} and above get an extra ${Math.round(EXTRA_DISCOUNT_RATE * 100)}% off, applied automatically at checkout.`,
  },
  {
    q: "How can I track my order?",
    a: "Open the Track Order page and enter your Order ID and the mobile number used while ordering. You do not need an account.",
  },
  {
    q: "Do I need an account to order?",
    a: "No, you can check out as a guest. An account lets you see all your orders in one place under My Orders.",
  },
  {
    q: "Can I cancel my order?",
    a: "You can cancel until your order is shipped. Contact us as soon as possible with your Order ID and we will help.",
  },
  {
    q: "What if I receive a damaged or wrong item?",
    a: `Contact us within ${SITE.returnWindowHours} hours of delivery with your Order ID and clear photos. After checking, we will arrange a replacement or refund. Please see our Refund Policy for details.`,
  },
  {
    q: "How should I store dry fruits and spices?",
    a: "Keep them in an airtight container in a cool, dry place away from direct sunlight. In humid weather, refrigerating nuts helps them stay fresh for longer.",
  },
];
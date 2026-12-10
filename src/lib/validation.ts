import { z } from "zod";

export const checkoutSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  email: z.string().trim().email("Enter a valid email"),
  address: z.string().trim().min(10, "Enter your complete address"),
  city: z.string().trim().min(2, "Enter your city"),
  state: z.string().trim().min(2, "Enter your state"),
  pincode: z.string().regex(/^[1-9]\d{5}$/, "Enter a valid 6-digit pincode"),
  payment: z.enum(["cod", "online"]),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;

export const orderSchema = checkoutSchema.extend({
  items: z
    .array(
      z.object({
        id: z.string().min(1),
        qty: z.number().int().min(1).max(10),
      })
    )
    .min(1, "Cart is empty"),
});
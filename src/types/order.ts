export type OrderStatus =
  | "placed"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled";

export type OrderView = {
  orderId: string;
  status: OrderStatus;
  createdAt: string;
  items: {
    name: string;
    weight: string;
    price: number;
    mrp: number;
    qty: number;
  }[];
  totals: {
    subtotal: number;
    extraDiscount: number;
    shipping: number;
    total: number;
  };
  payment: { method: "cod" | "online"; status: "pending" | "paid" | "failed" };
  shipping: { address?: string; city: string; state: string; pincode: string };
};
export type AdminOrder = OrderView & {
  customer: { name: string; phone: string; email: string };
  shipping: OrderView["shipping"] & { address: string };
};
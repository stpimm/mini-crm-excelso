import { z } from "zod";

export const OrderItemSchema = z.object({
  name: z.string().min(1, "Nama item wajib diisi"),
  qty: z.number().int().positive("Kuantitas harus lebih dari 0"),
  price: z.number().nonnegative("Harga tidak boleh negatif"),
});

export const OrderSchema = z.object({
  id: z.string().uuid(),
  customer_id: z.string().uuid("ID Customer tidak valid"),
  items: z.array(OrderItemSchema).min(1, "Minimal 1 item"),
  total_price: z.number().nonnegative(),
  createdAt: z.string().datetime(),
});

export const CreateOrderSchema = OrderSchema.omit({
  id: true,
  createdAt: true,
});

export type OrderItem = z.infer<typeof OrderItemSchema>;
export type Order = z.infer<typeof OrderSchema>;
export type CreateOrderInput = z.infer<typeof CreateOrderSchema>;

import { z } from "zod";

export const CustomerSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1, "Nama wajib diisi"),
  email: z.string().email("Email tidak valid"),
  phone: z.string().regex(/^\d+$/, "Nomor telepon harus berupa angka saja").min(8, "Nomor telepon minimal 8 digit"),
  createdAt: z.string().datetime(),
});

export const CreateCustomerSchema = CustomerSchema.omit({
  id: true,
  createdAt: true,
});

export type Customer = z.infer<typeof CustomerSchema>;
export type CreateCustomerInput = z.infer<typeof CreateCustomerSchema>;

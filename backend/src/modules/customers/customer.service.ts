import crypto from "crypto";
import { CustomerRepository } from "./customer.repository.js";
import { Customer, CreateCustomerInput } from "@crm/schemas";
import { AppError } from "../../middlewares/errorHandler.js";

export class CustomerService {
  private repository = new CustomerRepository();

  async getCustomers(searchQuery?: string): Promise<Customer[]> {
    const all = await this.repository.findAll();
    if (searchQuery && searchQuery.trim().length >= 3) {
      const q = searchQuery.toLowerCase().trim();
      return all.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          c.phone.includes(q)
      );
    }
    return all;
  }

  async createCustomer(input: CreateCustomerInput): Promise<Customer> {
    const existingEmail = await this.repository.findByEmail(input.email);
    if (existingEmail) {
      throw new AppError(400, "Email customer sudah terdaftar");
    }

    const existingPhone = await this.repository.findByPhone(input.phone);
    if (existingPhone) {
      throw new AppError(400, "Nomor telepon customer sudah terdaftar");
    }

    const customer: Customer = {
      id: crypto.randomUUID(),
      ...input,
      createdAt: new Date().toISOString(),
    };

    return this.repository.create(customer);
  }

  async updateCustomer(id: string, input: CreateCustomerInput): Promise<Customer> {
    const customer = await this.repository.findById(id);
    if (!customer) {
      throw new AppError(404, "Customer tidak ditemukan");
    }

    const existingEmail = await this.repository.findByEmail(input.email);
    if (existingEmail && existingEmail.id !== id) {
      throw new AppError(400, "Email customer sudah terdaftar");
    }

    const existingPhone = await this.repository.findByPhone(input.phone);
    if (existingPhone && existingPhone.id !== id) {
      throw new AppError(400, "Nomor telepon customer sudah terdaftar");
    }

    const updatedCustomer: Customer = {
      ...customer,
      name: input.name,
      email: input.email,
      phone: input.phone,
    };

    return this.repository.update(updatedCustomer);
  }

  async customerExists(id: string): Promise<boolean> {
    const customer = await this.repository.findById(id);
    return customer !== null;
  }
}

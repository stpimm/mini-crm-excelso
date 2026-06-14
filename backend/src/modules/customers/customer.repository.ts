import { readDb, writeDb } from "../../db/dbClient.js";
import { Customer } from "@crm/schemas";

export class CustomerRepository {
  async findAll(): Promise<Customer[]> {
    const db = await readDb();
    return db.customers;
  }

  async findById(id: string): Promise<Customer | null> {
    const db = await readDb();
    return db.customers.find((c) => c.id === id) || null;
  }

  async findByEmail(email: string): Promise<Customer | null> {
    const db = await readDb();
    return db.customers.find((c) => c.email.toLowerCase() === email.toLowerCase()) || null;
  }

  async findByPhone(phone: string): Promise<Customer | null> {
    const db = await readDb();
    return db.customers.find((c) => c.phone.trim() === phone.trim()) || null;
  }

  async create(customer: Customer): Promise<Customer> {
    const db = await readDb();
    db.customers.push(customer);
    await writeDb(db);
    return customer;
  }

  async update(customer: Customer): Promise<Customer> {
    const db = await readDb();
    const idx = db.customers.findIndex((c) => c.id === customer.id);
    if (idx !== -1) {
      db.customers[idx] = customer;
      await writeDb(db);
    }
    return customer;
  }
}

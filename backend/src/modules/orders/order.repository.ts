import { readDb, writeDb } from "../../db/dbClient.js";
import { Order } from "@crm/schemas";

export class OrderRepository {
  async findAll(): Promise<Order[]> {
    const db = await readDb();
    return db.orders;
  }

  async findByCustomerId(customerId: string): Promise<Order[]> {
    const db = await readDb();
    return db.orders.filter((o) => o.customer_id === customerId);
  }

  async create(order: Order): Promise<Order> {
    const db = await readDb();
    db.orders.push(order);
    await writeDb(db);
    return order;
  }
}

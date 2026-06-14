import crypto from "crypto";
import { OrderRepository } from "./order.repository.js";
import { CustomerRepository } from "../customers/customer.repository.js";
import { Order, CreateOrderInput } from "@crm/schemas";
import { AppError } from "../../middlewares/errorHandler.js";

export class OrderService {
  private repository = new OrderRepository();
  private customerRepository = new CustomerRepository();

  async getOrders(customerId?: string): Promise<Order[]> {
    if (customerId) {
      return this.repository.findByCustomerId(customerId);
    }
    return this.repository.findAll();
  }

  async createOrder(input: CreateOrderInput): Promise<Order> {
    const customerExists = await this.customerRepository.findById(input.customer_id);
    if (!customerExists) {
      throw new AppError(404, "Customer tidak ditemukan");
    }

    const calculatedTotal = input.items.reduce((sum, item) => {
      return sum + item.price * item.qty;
    }, 0);

    const order: Order = {
      id: crypto.randomUUID(),
      customer_id: input.customer_id,
      items: input.items,
      total_price: calculatedTotal,
      createdAt: new Date().toISOString(),
    };

    return this.repository.create(order);
  }
}

import { Request, Response, NextFunction } from "express";
import { OrderService } from "./order.service.js";

export class OrderController {
  private service = new OrderService();

  getOrders = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const customerId = req.query.customer_id as string | undefined;
      const orders = await this.service.getOrders(customerId);
      res.status(200).json({
        success: true,
        data: orders,
      });
    } catch (error) {
      next(error);
    }
  };

  createOrder = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const newOrder = await this.service.createOrder(req.body);
      res.status(201).json({
        success: true,
        data: newOrder,
      });
    } catch (error) {
      next(error);
    }
  };
}

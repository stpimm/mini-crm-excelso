import { Request, Response, NextFunction } from "express";
import { CustomerService } from "./customer.service.js";

export class CustomerController {
  private service = new CustomerService();

  getCustomers = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const q = req.query.q as string | undefined;
      const customers = await this.service.getCustomers(q);
      res.status(200).json({
        success: true,
        data: customers,
      });
    } catch (error) {
      next(error);
    }
  };

  createCustomer = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const newCustomer = await this.service.createCustomer(req.body);
      res.status(201).json({
        success: true,
        data: newCustomer,
      });
    } catch (error) {
      next(error);
    }
  };

  updateCustomer = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = req.params.id;
      const updated = await this.service.updateCustomer(id, req.body);
      res.status(200).json({
        success: true,
        data: updated,
      });
    } catch (error) {
      next(error);
    }
  };
}

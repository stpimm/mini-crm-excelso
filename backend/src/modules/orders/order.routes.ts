import { Router } from "express";
import { OrderController } from "./order.controller.js";
import { validateBody } from "../../middlewares/validateRequest.js";
import { CreateOrderSchema } from "@crm/schemas";

const router = Router();
const controller = new OrderController();

router.get("/", controller.getOrders);
router.post("/", validateBody(CreateOrderSchema), controller.createOrder);

export default router;

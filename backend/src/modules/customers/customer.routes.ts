import { Router } from "express";
import { CustomerController } from "./customer.controller.js";
import { validateBody } from "../../middlewares/validateRequest.js";
import { CreateCustomerSchema } from "@crm/schemas";

const router = Router();
const controller = new CustomerController();

router.get("/", controller.getCustomers);
router.post("/", validateBody(CreateCustomerSchema), controller.createCustomer);
router.put("/:id", validateBody(CreateCustomerSchema), controller.updateCustomer);

export default router;

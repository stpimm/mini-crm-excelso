import express from "express";
import cors from "cors";
import customerRoutes from "./modules/customers/customer.routes.js";
import orderRoutes from "./modules/orders/order.routes.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/customers", customerRoutes);
app.use("/orders", orderRoutes);

app.use(errorHandler);

export default app;

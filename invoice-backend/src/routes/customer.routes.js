
import express from "express";
import { allGetCustomers, addCustomer, updateCustomer, deleteCustomer } from "../controllers/customer.controller.js";

const router = express.Router();

router.get("/customers", allGetCustomers);
router.post("/customers", addCustomer);
router.put("/customers/:id", updateCustomer);
router.delete("/customers/:id", deleteCustomer);

export default router;

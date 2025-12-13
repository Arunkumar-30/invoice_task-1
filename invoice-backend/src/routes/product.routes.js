
import express from "express";
import { allGetProducts, addProduct, updateProduct, deleteProduct } from "../controllers/product.controller.js";


const router = express.Router();

router.get("/products", allGetProducts);
router.post("/products", addProduct);
router.put("/products/:id", updateProduct);
router.delete("/products/:id", deleteProduct);

export default router;

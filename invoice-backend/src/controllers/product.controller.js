import { Product } from "../models/index.js";

export const allGetProducts = async (req, res) => {
    try {
        const products = await Product.findAll();
        res.status(200).json(products);
    } catch (error) {
        console.error("Error fetching products:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const addProduct = async (req, res) => {
    try {
        const { name, unitPrice } = req.body;
        const newProduct = await Product.create({ name, unitPrice });
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}

export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, unitPrice } = req.body;
        const product = await Product.findByPk(id);
        if (!product) {
            return res.status(404).json({ message: "product not found" });
        }
        await Customer.update({ name, unitPrice }, { where: { id } });
        const updatedProduct = await Product.findByPk(id);
        res.status(200).json(updatedProduct);
    }
    catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}

export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id);
        if (!product) {
            return res.status(404).json({ message: "product not found" });
        }
        await Product.destroy({ where: { id } });
        res.status(200).json({ message: "Product deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}
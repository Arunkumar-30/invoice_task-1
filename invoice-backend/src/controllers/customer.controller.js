import { Customer } from "../models/index.js";

export const allGetCustomers = async (req, res) => {
    try {
        const customers = await Customer.findAll();
        res.status(200).json(customers);
    } catch (error) {
        console.error("Error fetching customers:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const addCustomer = async (req, res) => {
    try {
        const { name, address, mobile } = req.body;
        const newCustomer = await Customer.create({ name, address, mobile });
        res.status(201).json(newCustomer);
    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}

export const updateCustomer = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, address, mobile } = req.body;
        const customer = await Customer.findByPk(id);
        if (!customer) {
            return res.status(404).json({ message: "Customer not found" });
        }
        await Customer.update({ name, address, mobile }, { where: { id } });
        const updatedCustomer = await Customer.findByPk(id);
        res.status(200).json(updatedCustomer);
    }
    catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}

export const deleteCustomer = async (req, res) => {
    try {
        const { id } = req.params;
        const customer = await Customer.findByPk(id);
        if (!customer) {
            return res.status(404).json({ message: "Customer not found" });
        }
        await Customer.destroy({ where: { id } });
        res.status(200).json({ message: "Customer deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}
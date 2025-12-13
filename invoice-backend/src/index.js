import express from 'express'
import cors from 'cors'
import bodyParser from 'body-parser'
import dotenv from 'dotenv';
dotenv.config();

import { sequelize } from './models/index.js';
import invoiceRoutes from './routes/invoice.routes.js';
import customerRoutes from './routes/customer.routes.js';
import productsRoutes from './routes/product.routes.js';


const app = express();
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use("/api/sales", invoiceRoutes);
app.use("/api", customerRoutes);
app.use("/api", productsRoutes);

const PORT = process.env.PORT || 5000;

sequelize
    .authenticate()
    .then(() => {
        console.log("Database Connected");

        sequelize.sync({ alter: false }).then(() => {
            app.listen(PORT, () => console.log(`Server running on ${PORT}`));
        });
    })
    .catch((err) => console.error("DB Error:", err));

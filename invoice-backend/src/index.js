const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config();

const { sequelize } = require("./models");
const invoiceRoutes = require("./routes/invoice.routes");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use("/api/sales", invoiceRoutes);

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

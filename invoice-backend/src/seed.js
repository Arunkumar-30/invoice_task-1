const { sequelize, Customer, Product } = require("./models");

async function seed() {
    await sequelize.sync({ force: true });

    await Customer.bulkCreate([
        { name: "ABC Traders", address: "MG Road", mobile: "9999999991" },
        { name: "XYZ Enterprises", address: "Park Street", mobile: "9999999992" },
        { name: "empty", address: "South street", mobile: "9999999992" }
    ]);

    await Product.bulkCreate([
        { name: "Product A", unitPrice: 100 },
        { name: "Product B", unitPrice: 250 },
        { name: "Product C", unitPrice: 500 }
    ]);

    console.log("Seed Completed");
    process.exit();
}

seed();

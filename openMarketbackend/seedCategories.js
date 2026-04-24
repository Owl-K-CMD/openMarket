const mongoose = require("mongoose");
const Category = require("./models/category.model");
const config = require("./utils/config");

const ensureIndexes = async () => {
  await Category.init();
};

const categories = [
  {
    name: "Fruits",
    attributes: [
      { name: "weight", type: "string" },
      { name: "origin", type: "string" },
      { name: "organic", type: "boolean" }
    ]
  },
  {
    name: "Vehicle",
    attributes: [
      { name: "mileage", type: "string" },
      { name: "origin", type: "string" },
      { name: "status", type: "string" }
    ]
  },
  {
    name: "Groceries",
    attributes: [
      { name: "calories", type: "string" },
      { name: "origin", type: "string" },
      { name: "organic", type: "boolean" },
      { name: "unit", type: "string" }
    ]
  },
  {
    name: "Liquor",
    attributes: [
      { name: "origin", type: "string" },
      { name: "alcohol_volume", type: "string" },
      { name: "quantity", type: "string" }
    ]
  }, {
    name: "Books",
    attributes: [
      { name: "author", type: "string" },
      { name: "publication_year", type: "string" },
      { name: "genre", type: "string" },
      { name: "language", type: "string" },
      { name: "pages", type: "string" },
      { name: "publisher", type: "string" },
      { name: "isbn", type: "string" },
      {name: "title", type: "string"}
    ]
  },
  {
    name: "Technology",
    attributes: [
      { name: "brand", type: "string" },
      {name: "type", type: "string" },
      { name: "model", type: "string" },
      { name: "specs", type: "string" },
      { name: "warranty", type: "string" }
    ]
  }
];

const seedCategories = async () => {
  try {
    await mongoose.connect(config.MONGODB_URI);
    console.log("MongoDB connected");

    await ensureIndexes();

    for (const cat of categories) {
      await Category.updateOne(
        { name: cat.name.toLowerCase() },
        {
          $set: {
            name: cat.name.toLowerCase(),
            attributes: cat.attributes
          }
        },
        { upsert: true }
      );
    }

    console.log("Categories seeded created");
  } catch (error) {
    console.error("❌ Error seeding categories:", error);
  } finally {
    await mongoose.disconnect();
    process.exit();
  }
};

seedCategories();
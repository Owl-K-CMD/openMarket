const Category = require("../models/category.model.js");
const express = require('express');
const CategoriesRouter = express.Router();

CategoriesRouter.get('/categories', async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

CategoriesRouter.post('/categories', async (req, res) => {
  try {

    const { name, attributes } = req.body;

    if (!name || !attributes) {
      return res.status(400).json({ error: 'Name and attributes are required' });
    }
    console.log("BODY:", req.body);
    console.log("TYPE:", typeof req.body.attributes);
    const category = new Category({ name, attributes });

    await category.save();

    res.status(201).json(category);
    console.log("Category created:", category);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

CategoriesRouter.delete('/delete/:id', async(req, res) => {
  try {
        const categoryToDelete = await Category.findByIdAndDelete(req.params.id);
            if (!categoryToDelete) {
                return res.status(404).json({ message: 'Category not found' });
            }
            res.status(204).json({ message: 'Category deleted successfully' });
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
})

module.exports = CategoriesRouter;
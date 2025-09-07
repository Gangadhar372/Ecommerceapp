const Item = require("../models/Item");

const getItems = async (req, res) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const addItem = async (req, res) => {
  try {
    const { name, price, description } = req.body;
    const newItem = new Item({ name, price, description });
    await newItem.save();
    res.json({ message: "Item added successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { getItems, addItem };

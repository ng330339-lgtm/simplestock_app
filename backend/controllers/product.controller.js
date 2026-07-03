const productModel = require('../models/product.model');

const getAll = async (req, res) => {
  try {
    const products = await productModel.getAllProducts();
    return res.json(products);
  } catch (error) {
    console.error('Fetch products error:', error);
    return res.status(500).json({ message: 'Unable to fetch products.' });
  }
};

const getById = async (req, res) => {
  try {
    const product = await productModel.getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }
    return res.json(product);
  } catch (error) {
    console.error('Fetch product error:', error);
    return res.status(500).json({ message: 'Unable to fetch product.' });
  }
};

const parseNumber = (value) => {
  if (typeof value === 'number') return value;
  if (typeof value === 'string') {
    const parsed = Number(value);
    return Number.isNaN(parsed) ? null : parsed;
  }
  return null;
};

const parseCurrency = (value) => {
  if (typeof value === 'string' && value.trim().length > 0) {
    return value.trim().toUpperCase();
  }
  return 'USD';
};

const create = async (req, res) => {
  try {
    const { name, description, price, quantity, currency } = req.body;
    const parsedPrice = parseNumber(price);
    const parsedQuantity = parseNumber(quantity);
    const parsedCurrency = parseCurrency(currency);

    if (!name || parsedPrice === null || parsedQuantity === null) {
      return res.status(400).json({ message: 'Name, price, and quantity are required.' });
    }

    const product = await productModel.createProduct({
      name,
      description,
      price: parsedPrice,
      quantity: parsedQuantity,
      currency: parsedCurrency,
    });
    return res.status(201).json(product);
  } catch (error) {
    console.error('Create product error:', error);
    return res.status(500).json({ message: 'Unable to create product.' });
  }
};

const update = async (req, res) => {
  try {
    const { name, description, price, quantity, currency } = req.body;
    const parsedPrice = parseNumber(price);
    const parsedQuantity = parseNumber(quantity);
    const parsedCurrency = parseCurrency(currency);

    if (!name || parsedPrice === null || parsedQuantity === null) {
      return res.status(400).json({ message: 'Name, price, and quantity are required.' });
    }

    const existing = await productModel.getProductById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    const updated = await productModel.updateProduct(req.params.id, {
      name,
      description,
      price: parsedPrice,
      quantity: parsedQuantity,
      currency: parsedCurrency,
    });
    return res.json(updated);
  } catch (error) {
    console.error('Update product error:', error);
    return res.status(500).json({ message: 'Unable to update product.' });
  }
};

const remove = async (req, res) => {
  try {
    const existing = await productModel.getProductById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    await productModel.deleteProduct(req.params.id);
    return res.status(204).send();
  } catch (error) {
    console.error('Delete product error:', error);
    return res.status(500).json({ message: 'Unable to delete product.' });
  }
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};

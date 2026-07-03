const db = require('../config/db');

const getAllProducts = async () => {
  const [rows] = await db.execute('SELECT id, name, description, price, quantity, currency FROM products ORDER BY id DESC');
  return rows;
};

const getProductById = async (id) => {
  const [rows] = await db.execute('SELECT id, name, description, price, quantity, currency FROM products WHERE id = ?', [id]);
  return rows[0];
};

const createProduct = async ({ name, description, price, quantity, currency }) => {
  const [result] = await db.execute(
    'INSERT INTO products (name, description, price, quantity, currency) VALUES (?, ?, ?, ?, ?)',
    [name, description, price, quantity, currency]
  );
  return { id: result.insertId, name, description, price, quantity, currency };
};

const updateProduct = async (id, { name, description, price, quantity, currency }) => {
  await db.execute(
    'UPDATE products SET name = ?, description = ?, price = ?, quantity = ?, currency = ? WHERE id = ?',
    [name, description, price, quantity, currency, id]
  );
  return getProductById(id);
};

const deleteProduct = async (id) => {
  await db.execute('DELETE FROM products WHERE id = ?', [id]);
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};

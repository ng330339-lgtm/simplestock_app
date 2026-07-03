const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const authRoutes = require('./routes/auth.routes');
const productRoutes = require('./routes/product.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'SimpleStock API is running.' });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`SimpleStock backend listening on port ${port}`);
});

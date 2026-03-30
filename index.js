require('dotenv').config();
const express = require('express');
const cors = require('cors');

const customers = require('./routes/customers');
const products = require('./routes/products');
const orders = require('./routes/orders');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/customers', customers);
app.use('/api/products', products);
app.use('/api/orders', orders);

app.get('/', (req, res) => {
  res.json({ message: 'E-commerce API running' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

// Start server only in dev
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 3333;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;

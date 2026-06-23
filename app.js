const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

const inventory = {
  products: [
    { id: 1, name: 'Notebook', quantity: 10, price: 2.5 },
    { id: 2, name: 'Pen', quantity: 25, price: 1.2 }
  ],
  nextId: 3
};

app.get('/', (req, res) => {
  res.send(`Basic Inventory API\n\nGET /products - list current products\nPOST /products - add a new product { name, quantity, price }`);
});

app.get('/products', (req, res) => {
  res.json({ products: inventory.products });
});

app.post('/products', (req, res) => {
  const { name, quantity, price } = req.body;

  if (!name || typeof quantity !== 'number' || typeof price !== 'number') {
    return res.status(400).json({
      error: 'Invalid product data. Provide name (string), quantity (number), and price (number).'
    });
  }

  const product = {
    id: inventory.nextId++,
    name,
    quantity,
    price
  };

  inventory.products.push(product);
  res.status(201).json({ product });
});

app.listen(port, () => {
  console.log(`Inventory app listening on http://localhost:${port}`);
});

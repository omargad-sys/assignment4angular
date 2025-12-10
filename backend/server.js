const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use('/Images', express.static(path.join(__dirname, '..', 'Images')));

const products = [
  {
    id: 1,
    name: "AMD Ryzen 7 7800X3D",
    price: 379.99,
    description: "8 core processor built for exceptional gaming and multi-tasking performance",
    image: "Images/AMDRYZEN77800.webp"
  },
  {
    id: 2,
    name: "ASUS ROG Swift 240Hz Gaming Monitor",
    price: 1099.99,
    description: "Elite high-refresh-rate monitor featuring QHD or OLED technology for competitive gaming",
    image: "Images/ASUSmonitor.webp"
  },
  {
    id: 3,
    name: "Nvidia GeForce RTX 5070 Ti Graphics Card",
    price: 749.99,
    description: "Enthusiast-grade card delivering 4K gaming performance with DLSS 4 and ray tracing",
    image: "Images/NvidiaGeForceGPU.webp"
  },
  {
    id: 4,
    name: "Intel Core i7-14700K",
    price: 339.99,
    description: "20-core CPU that delivers a powerful balance of gaming and multi-threaded productivity",
    image: "Images/intelCorei7.webp"
  }
];

let selectedProduct = null;

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.post('/api/select-product', (req, res) => {
  const { productId } = req.body;
  selectedProduct = products.find(p => p.id === productId);

  if (selectedProduct) {
    res.json({ success: true, message: 'Product selected', product: selectedProduct });
  } else {
    res.status(404).json({ success: false, message: 'Product not found' });
  }
});

app.get('/api/selected-product', (req, res) => {
  if (selectedProduct) {
    res.json(selectedProduct);
  } else {
    res.status(404).json({ message: 'No product selected' });
  }
});

app.post('/api/submit-order', (req, res) => {
  res.json({ message: "Your item will be delivered soon." });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

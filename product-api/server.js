require("dotenv").config();
const express = require("express");
const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());


app.use((req, res, next) => {
    const time = new Date().toISOString();
    console.log(`[${time}] ${req.method} ${req.originalUrl}`);
    next();
});

let products = [
    { id: 1, name: "iPhone 16", price: 1800, stock: 10 },

    { id: 2, name: "MacBook Air", price: 2500, stock: 5 },

    { id: 3, name: "AirPods", price: 350, stock: 0 }

];

app.get("/api/products", (req, res) => {
    const { inStock } = req.query;

    if (inStock === "true") {
        const available = products.filter((pro) => pro.stock > 0);
        return res.status(200).json(available);
    }

    return res.status(200).json(products);
});

app.get("/api/products/:id", (req, res) => {
    const id = Number(req.params.id);
    const product = products.find((pro) => pro.id === id);

    if (!product) {
        return res.status(404).json({ message: "Mehsul Tapilmadi" });
    }
    return res.status(200).json(product);
});

app.post("/api/products", (req, res) => {
    const { name, price, stock } = req.body;

    if (typeof name !== "string" || name.trim() === "") {
        return res.status(400).json({ message: "name sahesi lazimdir" });
    }
    if (typeof price !== "number" || !Number.isFinite(price) || price <= 0) {
        return res.status(400).json({ message: "price mecburidir ve 0-dan boyuk eded olmalidir" });
    }
    if (typeof stock !== "number" || !Number.isInteger(stock) || stock < 0) {
        return res.status(400).json({ message: "stock menfi olmayan eded olmalidir" });
    }
    const newID = products.length > 0
        ? Math.max(...products.map((pro) => pro.id)) + 1
        : 1;
    const newProduct = {
        id: newID,
        name: name.trim(),
        price,
        stock
    };
    products.push(newProduct);
    return res.status(201).json(newProduct);
});

app.patch("/api/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((pro) => pro.id === id);

  if (!product) {
    return res.status(404).json({ message: "Mehsul Tapilmadi" });
  }

  const { name, price, stock } = req.body;

  if (name !== undefined) {
    if (typeof name !== "string" || name.trim() === "") {
      return res.status(400).json({ message: "name bos ola bilmez" });
    }
    product.name = name.trim();
  }

  if (price !== undefined) {
    if (typeof price !== "number" || !Number.isFinite(price) || price <= 0) {
      return res.status(400).json({ message: "price 0-dan boyuk eded olmalidir" });
    }
    product.price = price;
  }

  if (stock !== undefined) {
    if (typeof stock !== "number" || !Number.isInteger(stock) || stock < 0) {
      return res.status(400).json({ message: "stock menfi olmayan tam eded olmalidir" });
    }
    product.stock = stock;
  }

  return res.status(200).json(product);
});


app.delete("/api/products/:id", (req, res) => {
    const id = Number(req.params.id)
    const index = products.findIndex((pro) => pro.id === id)

    if (index === -1) {
        return res.status(404).json({ message: "Mehsul Tapilmadi" })
    }
    const [deletedProduct] = products.splice(index, 1);
    return res.status(200).json({ message: "mehsul ugurla silindi", product: deletedProduct })

})
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

async function createProducts() {
  await Product.insertMany([
    {
      name: "T-Shirt",
      price: 499,
      category: "Apparel",
      variants: [
        { color: "Red", size: "M", stock: 20 },
        { color: "Blue", size: "L", stock: 15 }
      ]
    },
    {
      name: "Sneakers",
      price: 2999,
      category: "Footwear",
      variants: [
        { color: "White", size: 9, stock: 10 },
        { color: "Black", size: 10, stock: 5 }
      ]
    }
  ]);
}

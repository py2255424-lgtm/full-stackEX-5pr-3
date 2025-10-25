use ecommerceDB;

db.products.insertMany([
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
  },
  {
    name: "Laptop",
    price: 55000,
    category: "Electronics",
    variants: [
      { color: "Silver", size: "15-inch", stock: 7 },
      { color: "Space Gray", size: "13-inch", stock: 4 }
    ]
  }
]);

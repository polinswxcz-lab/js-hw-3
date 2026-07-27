const products = [
  {
    id: 1,
    name: "Ноутбук",
    category: "Електроніка",
    price: 35000,
    inStock: true,
    rating: 4.8,
  },
  {
    id: 2,
    name: "Смартфон",
    category: "Електроніка",
    price: 28000,
    inStock: false,
    rating: 4.7,
  },
  {
    id: 3,
    name: "Навушники",
    category: "Аксесуари",
    price: 3200,
    inStock: true,
    rating: 4.5,
  },
  {
    id: 4,
    name: "Клавіатура",
    category: "Аксесуари",
    price: 1800,
    inStock: true,
    rating: 4.3,
  },
  {
    id: 5,
    name: "Миша",
    category: "Аксесуари",
    price: 1200,
    inStock: false,
    rating: 4.1,
  },
  {
    id: 6,
    name: "Монітор",
    category: "Електроніка",
    price: 14000,
    inStock: true,
    rating: 4.9,
  },
  {
    id: 7,
    name: "Принтер",
    category: "Техніка",
    price: 7500,
    inStock: false,
    rating: 4.2,
  },
  {
    id: 8,
    name: "Вебкамера",
    category: "Техніка",
    price: 2600,
    inStock: true,
    rating: 4.4,
  },
  {
    id: 9,
    name: "Колонки",
    category: "Аксесуари",
    price: 4100,
    inStock: true,
    rating: 4.6,
  },
  {
    id: 10,
    name: "Планшет",
    category: "Електроніка",
    price: 19500,
    inStock: false,
    rating: 4.7,
  },
];

// 1

const productNames = products.map(product => product.name);
console.log(productNames);


// 2

const product = products.find(product => product.id === 7);
console.log(product);


// 3

const allInStock = products.every(product => product.inStock);
console.log(allInStock);


// 4

const electronics = products.filter(product => product.category === "Електроніка");
console.log(electronics);


// 5

const increasedPrices = products.map(product => ({
    ...product,
    price: product.price * 1.15
}));
console.log(increasedPrices);


// 6

const sortedProducts = [...products].sort((a, b) => b.price - a.price);
console.log(sortedProducts);


// 7

const bestProduct = products.reduce((best, product) =>
    product.rating > best.rating ? product : best
);
console.log(bestProduct);


// 8

const totalPrice = products.reduce((sum, product) => sum + product.price, 0);
console.log(totalPrice);


// 9

const availableProducts = products.filter(product =>
    product.inStock && product.rating >= 4.5
);
console.log(availableProducts);


// 10

const productStatus = products.map(product => ({
    name: product.name,
    status: product.inStock ? "Є в наявності" : "Немає в наявності"
}));
console.log(productStatus);
import { PRODUCTS } from "./data/products.js";
import { isExpired } from "./utils/date.js";
import { addProduct } from "./services/productService.js";


console.log("Liste complète des produits :");
PRODUCTS.forEach(p => console.log(p));

console.log("\nNoms des produits :");
PRODUCTS.forEach(p => console.log(p.name));


const expired = PRODUCTS.filter(p => isExpired(p.expiryDate));
console.log("\nProduits expirés :", expired);


const total = PRODUCTS.reduce((somme, p) => somme + p.price * p.quantity, 0);
console.log("\nValeur totale du stock :", total, "MAD");


const promo = PRODUCTS.filter(p => p.tags.includes("promo"));
console.log("\nProduits en promotion :", promo.map(p => p.name));

const sorted = [...PRODUCTS].sort((a, b) => a.price - b.price);
console.log("\nTri par prix croissant :", sorted.map(p => p.name));

const newList = await addProduct(PRODUCTS, {
  name: "Savon",
  category: "Hygiène",
  price: 5,
  quantity: 10,
  expiryDate: "2026-01-01",
  tags: ["hygiene"]
});

console.log("\nAprès ajout :", newList.length, "produits");

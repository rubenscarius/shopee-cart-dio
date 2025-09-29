import * as cartServices from "./services/cart.js";
import createItem from "./services/item.js";

const myCart = [];
const myWishlist = [];

console.log("Welcome to Shopee Cart!");

const item1 = await createItem("Laptop", 1000.9, 1);
const item2 = await createItem("Mouse", 89.9, 3);
const item3 = await createItem("Keyboard", 59.9, 2);

await cartServices.addItemToCart(myCart, item1);
await cartServices.addItemToCart(myCart, item2);
await cartServices.addItemToCart(myCart, item3);

cartServices.displayCart(myCart);

await cartServices.removeItemFromCart(myCart, "Mouse");
await cartServices.updateItemQuantity(myCart, "Laptop", 2);
await cartServices.subtractItemQuantity(myCart, "Keyboard", 1);

cartServices.displayCart(myCart);

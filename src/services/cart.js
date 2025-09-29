// adiciona um item ao carrinho
async function addItemToCart(cart, item) {
  cart.push(item);
  return cart;
}

// exibe o conteúdo do carrinho
async function displayCart(cart) {
  console.log("Cart Contents:");
  cart.forEach((item, index) => {
    console.log(
      `${index + 1}. ${item.name} - $${item.price} x ${item.quantity} = $${
        item.subtotal
      }`
    );
  });
  console.log(
    `Total: $${cart
      .reduce((total, item) => total + parseFloat(item.subtotal), 0)
      .toFixed(2)}`
  );
}

// remove um item do carrinho pelo nome
async function removeItemFromCart(cart, itemName) {
  const index = cart.findIndex((item) => item.name === itemName);
  if (index !== -1) {
    cart.splice(index, 1);
  }
}

// adiciona a quantidade de um item no carrinho caso ele já exista
async function updateItemQuantity(cart, itemName, quantity) {
  const item = cart.find((item) => item.name === itemName);
  if (item) {
    item.quantity += quantity;
    item.subtotal = (item.price * item.quantity).toFixed(2);
  } else {
    console.log(`Item ${itemName} not found in cart.`);
  }
}

// subtrai a quantidade de um item no carrinho caso ele já exista
async function subtractItemQuantity(cart, itemName, quantity) {
  const item = cart.find((item) => item.name === itemName);
  if (item) {
    item.quantity -= quantity;
    if (item.quantity < 0) item.quantity = 0;
    item.subtotal = (item.price * item.quantity).toFixed(2);
  } else {
    console.log(`Item ${itemName} not found in cart.`);
  }
}

export {
  addItemToCart,
  displayCart,
  removeItemFromCart,
  updateItemQuantity,
  subtractItemQuantity,
};

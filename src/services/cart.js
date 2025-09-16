async function addItem (userCart, item) {
    userCart.push(item);
}

async function deleteItem (userCart, name) {
    const index = userCart.findIndex((item) => item.name === name);

    if (index !== -1){
        userCart.splice(index, 1);
    }
}

async function removeItem(userCart, item) {
    const indexFound = userCart.findIndex((p) => p.name === item.name);
    console.log(indexFound);

    if(indexFound == -1){
        length.log("Item não encontrado");
        return;
    }

    if(userCart[indexFound].quantity > 1){
        userCart[indexFound].quantity -=1;
    }

    if(userCart[indexFound].quantity == 1){
        userCart.splice(indexFound, 1);
    }

}

async function calculateTotal(userCart) {
    console.log("\nShopee cart total is :");
    console.log(userCart.reduce((total, item) => total + item.subtotal(), 0));
}

async function displayCart(userCart){
    console.log("\nShopee cart")
    userCart.forEach((item, index) => {
        console.log(`${index + 1}.${item.name} - R$ ${item.price} | ${item.quantity} | Subtotal ${item.subtotal()}`)
    });
}

export{
    addItem,
    deleteItem,
    removeItem,
    calculateTotal,
    displayCart
}
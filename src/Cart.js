class Cart {
  constructor(discountStrategy) {
    this.items = [];
    this.discountStrategy = discountStrategy;
  }

  addItem(item) {
    this.items.push(item);
  }

  calculateTotal() {
    const subtotal = this.items.reduce((total, item) => total + item.price * item.quantity, 0);
    return this.discountStrategy.apply(subtotal);
  }

  printCart() {
    this.items.forEach(item => {
      console.log(`${item.name} (x${item.quantity}) - ${item.price * item.quantity} TND`);
    });
    console.log("Total :", this.calculateTotal(), "TND");
  }
}

module.exports = Cart;
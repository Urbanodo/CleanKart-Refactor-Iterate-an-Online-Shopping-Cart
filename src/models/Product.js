class Product {
  constructor(name, price, description = "", category = "") {
    this.name = name;
    this.price = price;
    this.description = description;
    this.category = category;
    this.observers = [];
  }

  setPrice(newPrice) {
    if (newPrice < this.price) {
      this.notifyObservers(newPrice);
    }
    this.price = newPrice;
  }

  subscribe(observer) {
    this.observers.push(observer);
  }

  notifyObservers(newPrice) {
    this.observers.forEach(observer => observer.update(this.name, newPrice));
  }
}

module.exports = Product;
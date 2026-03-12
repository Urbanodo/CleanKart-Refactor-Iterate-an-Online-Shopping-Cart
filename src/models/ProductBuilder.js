const Product = require('./Product');

class ProductBuilder {
  constructor() {
    this.name = "";
    this.price = 0;
    this.description = "";
    this.category = "";
  }

  setName(name) { this.name = name; return this; }
  setPrice(price) { this.price = price; return this; }
  setDescription(description) { this.description = description; return this; }
  setCategory(category) { this.category = category; return this; }

  build() {
    return new Product(this.name, this.price, this.description, this.category);
  }
}

module.exports = ProductBuilder;
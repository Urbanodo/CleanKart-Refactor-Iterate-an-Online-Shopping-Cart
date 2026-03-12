class User {
  constructor(name) {
    this.name = name;
  }

  update(productName, newPrice) {
    console.log(`Notification pour ${this.name} : ${productName} a baissé à ${newPrice} TND`);
  }
}

module.exports = User;
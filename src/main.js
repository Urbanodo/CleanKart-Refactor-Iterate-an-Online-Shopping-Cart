
console.log("=== Début du test panier d'achat ===");
const ProductBuilder = require('./models/ProductBuilder');
const User = require('./models/User');
const Cart = require('./Cart');
const { PercentageDiscount } = require('./models/DiscountStrategies');

// Création des produits via Builder
const apple = new ProductBuilder().setName("Apple").setPrice(1.5).setCategory("Fruits").build();
const orange = new ProductBuilder().setName("Orange").setPrice(2).setCategory("Fruits").build();

// Création des utilisateurs observateurs
const user1 = new User("Urbain");
const user2 = new User("Yaovi");

// Abonnement aux notifications de baisse de prix
apple.subscribe(user1);
apple.subscribe(user2);
orange.subscribe(user1);

// Création du panier avec remise de 10%
const cart = new Cart(new PercentageDiscount(10));

// Ajout des produits au panier
cart.addItem({ ...apple, quantity: 2 });
cart.addItem({ ...orange, quantity: 3 });

// Affichage du panier
cart.printCart();

// Simulation d'une baisse de prix
apple.setPrice(1.2);
orange.setPrice(1.8);
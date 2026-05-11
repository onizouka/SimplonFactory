import {Clothing} from "./models/Clothing";
import {Customer} from "./models/Customer";
import {Order} from "./models/Order";
import {Shoes} from "./models/Shoes";
import {ShoeSize} from "./enums/ShoeSize";
import {ClothingSize} from "./enums/ClothingSize";




const shoes = new Shoes(2, "air jordan",39, 190, ShoeSize.S39);
const clothing = new Clothing(1, "Blouson cuir", 15, 250, ClothingSize.L);
const customer = new Customer(1, "Jean", "jean@mail.com");
const order = new Order(3, customer,[clothing],new Date());
order.addProduct(shoes)
console.log(order.displayOrder());
console.log(order.infoLivraison());
console.log(order.dateLivraison());
console.log("Poids total :", order.calculateWeight(), "kg");
console.log("Total :", order.calculateTotal(), "€");
console.log("Frais de livraison :", order.calculateLivraison(), "€");
console.log(shoes.displayDetails());
order.removeProduct(2)
console.log("produit retiré !")
console.log(order.displayOrder());

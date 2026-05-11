import {Customer} from "./Customer";
import {Product} from "./Product";
import {Clothing} from "./Clothing";
import {ClothingSize} from "../enums/ClothingSize";
import {Deliverable} from "../interfaces/Deliverable";

export class Order implements Deliverable{

    orderId : number;
    customer: Customer;
    productsList: Product[];
    orderDate: Date;


    constructor(orderId: number, customer: Customer, productsList: Product[], orderDate: Date) {
        this.orderId = orderId;
        this.customer = customer;
        this.productsList = productsList;
        this.orderDate = orderDate;
    }

    calculateLivraison(): number {
        const weight = this.calculateWeight();
        if(weight<= 10){
            return 5;
        }else if (weight >= 10 && weight <= 20){
            return 10;
        }
        return 20;
    }

    infoLivraison(): string {
       return `Livraison pour ${this.customer.name}, frais : ${this.calculateLivraison()} €`
    }
    dateLivraison(): string {
        const delivery = new Date(this.orderDate);
        delivery.setDate(delivery.getDate()+5);
        return `Date de livraison : ${delivery.toLocaleDateString()}`
    }

    addProduct(product: Product): void {
        this.productsList.push(product);
    }

    removeProduct(productId: number): void {
        this.productsList = this.productsList.filter(product => product.productId !== productId);
    }

    calculateWeight(): number {
        return this.productsList.reduce((total, product) => total + product.weight, 0);
    }

    calculateTotal(): number{
        return this.productsList.reduce((total , product) =>total + product.price,0);
    }
    displayOrder(): string{
        const total = this.calculateTotal();
        const weight = this.calculateWeight();
        const products = this.productsList.map(product => product.displayDetails());
        return `commande n° ${this.orderId}, client : ${this.customer.name}, Produits : ${products} Poids total : ${weight} kg Total : ${total} €`;
    }



}

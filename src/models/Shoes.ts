import {ShoeSize} from "../enums/ShoeSize";
import {Product} from "./Product"

export class Shoes extends Product {
    shoeSize: ShoeSize;


    constructor(productId: number, name: string, weight: number, price: number, shoeSize: ShoeSize) {
        super(productId, name, weight, price);
        this.shoeSize = shoeSize;
    }

    displayDetails(): string {
        return `${super.displayDetails()}, taille : ${this.shoeSize}`;
    }

}




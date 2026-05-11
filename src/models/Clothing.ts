import {ClothingSize} from "../enums/ClothingSize";
import {Product} from "./Product"
 export class Clothing extends Product {
    clothingsize: ClothingSize;


    constructor(productId: number, name: string, weight: number, price: number, clothingsize:ClothingSize) {
        super(productId, name, weight, price);
        this.clothingsize = clothingsize;
    }

    displayDetails(): string {
        return `${super.displayDetails()}, taille : ${this.clothingsize}`;
    }
}

// Test
const clothing = new Clothing(1, "Blouson cuir", 15, 250, ClothingSize.L);
console.log(clothing.displayDetails());
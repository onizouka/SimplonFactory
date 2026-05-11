
 export abstract class Product {
    productId: number;
    name: string;
    weight: number;
    price: number;



    constructor(productId: number, name: string, weight: number, price: number) {
        this.productId = productId;
        this.name = name;
        this.weight = weight;
        this.price = price;
    }

    displayDetails(): string{
        return `produit n° ${this.productId} s'appelle ${this.name} et pése ${this.weight} kg, son prix et de : ${this.price} €`;

    }

}


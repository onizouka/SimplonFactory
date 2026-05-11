
export class Customer {
    customerId: number;
    name: string;
    email: string;


    constructor(customerId: number, name: string, email: string) {
        this.customerId = customerId;
        this.name = name;
        this.email = email;
    }

    displayInfo(): string {
        return `clien n° ${this.customerId} je m'appelle ${this.name}, voici mon email : ${this.email}`;
    }

}
const customer = new Customer(25,"jean" ," jean@mail.com");
    console.log(customer.displayInfo());







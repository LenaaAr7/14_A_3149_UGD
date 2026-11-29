class Coffee {
    constructor(name, size) {
        this.name = name;
        this.size = size;
        this.price = size === "small" ? 15000 : 22000;
    }

    describe() {
        return `Coffee ${this.name} (${this.size}) - Rp${this.price}`;
    }
}

class Tea {
    constructor(name, size) {
        this.name = name;
        this.size = size;
        this.price = size === "small" ? 12000 : 18000;
    }

    describe() {
        return `Tea ${this.name} (${this.size}) - Rp${this.price}`;
    }
}

class DrinkFactory {
    createDrink(type, name, size) {
        if (size !== "small" && size !== "large") {
            throw new Error("Invalid size!");
        }

        type = type.toLowerCase();

        if (type === "coffee") {
            return new Coffee(name, size);
        } else if (type === "tea") {
            return new Tea(name, size);
        }

        throw new Error("Unknown drink type!");
    }
}

class OrderManager {
    constructor() {
        if (OrderManager.instance) {
            return OrderManager.instance;
        }

        this.orders = [];
        OrderManager.instance = this;
    }

    addOrder(drink) {
        this.orders.push(drink);
    }

    printReceipt() {
        let subtotal = 0;
        this.orders.forEach(order => {
            console.log(order.describe());
            subtotal += order.price;
        });

        const discount = this.orders.length >= 2 ? subtotal * 0.1 : 0;
        const total = subtotal - discount;

        console.log(`Total pesanan: ${this.orders.length}`);
        console.log(`Subtotal: Rp${subtotal}`);
        console.log(`Diskon (10%): Rp${discount}`);
        console.log(`Total bayar: Rp${total}`);
    }
}

const factory = new DrinkFactory();
const m1 = new OrderManager();
const m2 = new OrderManager();

console.log("Singleton valid:", m1 === m2);

m1.addOrder(
    factory.createDrink("coffee", "Latte", "large")
);

m2.addOrder(
    factory.createDrink("TEA", "Lemon", "small")
);

try {
    factory.createDrink("juice", "Mango", "small");
} catch (error) {
    console.log("Error:", error.message);
}

try {
    factory.createDrink("tea", "Lemon", "medium");
} catch (error) {
    console.log("Error:", error.message);
}

m1.printReceipt();
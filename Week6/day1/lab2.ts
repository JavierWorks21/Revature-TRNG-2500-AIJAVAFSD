//Task 1
class Book {
    title : string = "";
    author : string = "";

    constructor(title : string, author : string){
        this.title = title;
        this.author = author;
    }

    getInfo() : string {
        return `Title: ${this.title} | Author: ${this.author}`;
    }
}

const book1 = new Book("Hunger Games", "JK");
console.log(book1.getInfo());

//Task 2
console.log()
class LibraryMember {
    readonly memberId : string = "";
    private borrowedCount = 0;


    constructor(memberId: string) {
        this.memberId = memberId;
    }

    borrow(){
        if(this.borrowedCount === 3){
            console.log("Limit reached: you can borrow only 3 books");
            console.log(`${this.memberId} has ${this.getBorrowedCount()} books checked out`)
        } else {
            this.borrowedCount++;
        }
    }

    getBorrowedCount() : number {
        return this.borrowedCount
    }
}

let tim = new LibraryMember("M1-00");

tim.borrow()
tim.borrow()
tim.borrow()
tim.borrow()
console.log(tim.getBorrowedCount());

//Task 3
console.log()
class Laptop {
    public brand : string = "";
    private price : number = 0;

    constructor(brand : string, price : number){
        this.brand = brand;
        this.price = price;
    }

    priceAfterDiscount(percent: number): number {
        let discountAmount = this.price * (percent/100);
        return this.price - discountAmount;
    }
}

let macbook = new Laptop("Apple", 1500);
console.log(`New Price after discount $${macbook.priceAfterDiscount(10)}`);

//Task 4
console.log();
class Result {
    private _score = 0;

    set score(value: number) {
        if (value > 100 || value < 0) {
            console.log(`Invalid score: ${value}`);
        } else {
            this._score = value;
        }
    }

    get grade(): string {
        if (this._score >= 90) {
            return "A";
        } else if (this._score >= 75) {
            return "B";
        } else if (this._score >= 50) {
            return "C";
        } else {
            return "F";
        }
    }
}

let result = new Result();

result.score = 120;
result.score = 83;
console.log(result.grade);

//Task 5
console.log();
class IdGenerator {
    static nextId = 1;

    static generate() : string{
        let id = `EMP-${this.nextId}`;
        this.nextId++;
        return id
    }
}

console.log(IdGenerator.generate());
console.log(IdGenerator.generate());
console.log(IdGenerator.generate());

//Task 6
console.log()
class Employee {
    empName : string = "";
    salary : number = 0;

    constructor(empName : string, salary: number){
        this.empName = empName;
        this.salary = salary;
    }

    describe(): string{
        return `${this.empName} earns $${this.salary}`;
    }
}

class Manager extends Employee {
    teamSize : number = 0;

    constructor(empName : string, salary: number, teamSize: number){
        super(empName, salary);
        this.teamSize = teamSize;
    }

    describe(): string{
        return super.describe() + ` and manages ${this.teamSize} people`;
    }
}

let emp1 = new Employee("Adrian", 75000);
let emp2 = new Manager("Javier", 96000, 5);

console.log(emp1.describe());
console.log(emp2.describe());



//Task 7
console.log();
abstract class Vehicle {
    name: string = "";

    abstract wheels() : number;

    info() : string{
        return `${this.name} has ${this.wheels()}`
    }
}

class Car extends Vehicle {
    name : string = "Porshe"
    wheels() : number {
        return 4
    }
}


class Bike extends Vehicle {
    name: string = "Susuki"
    wheels() : number {
        return 2;
    }
}

const vehicles : Vehicle[] = [new Car(), new Bike()];
// const tesla = new Car("Tesla")
vehicles.forEach(items => console.log(items.info()))

//Task 8
console.log()
interface Payable {
    pay(amount: number): string;
}

class UpiPayment {
    upiId : string = "javi@chaseBank"

    pay(amount: number) : string {
        return `Paid $${amount} using UPI: ${this.upiId}`
    }

}


class CardPayment  {
    lastFour : number = 1234;

    pay(amount: number) : string {
        return `Paid $${amount} using card ending with: ${this.lastFour}`
    }
}

const transactions : Payable[] = [new UpiPayment(), new CardPayment(), new CardPayment(), new CardPayment()]

transactions.forEach(item => console.log(item.pay(100)))

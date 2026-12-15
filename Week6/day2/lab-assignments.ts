// Lab 1
console.log()
console.log("Lab 1")
let student : [number, string, number] = [101, "Javier", 96];

console.log(`Student id: ${student[0]} | Student Name: ${student[1]} | Marks: ${student[2]}`);

let [studentId, studentName, marks] = student

console.log("Student name uppercased: ", studentName.toUpperCase());

//Lab 2
console.log()
console.log("Lab 2")
interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
}

// Create ProductKeys using keyof
type ProductKeys = keyof Product


// Create product object
let newPhone : Product = {
    id : 10,
    name : "IPhone 21",
    price : 1299,
    category : "Tech"
}

// Create displayProductProperty() function
function displayProductProperty(product : Product, key : ProductKeys) : void {
    console.log(product[key])
}


// Call the function

displayProductProperty(newPhone, "name");

//Lab 3
console.log()
console.log("Lab 3")

interface Book {
    id: number;
    title: string;
    author: string;
    price: number;
}

// Create Partial utility type
type UpdateBook = Partial<Book>

// Create original book object
let newBook : Book = {
    id : 2039,
    title : "Harry Potter",
    author : "JK. Rowling",
    price: 20.99
}


// Create update object
let updateBook : UpdateBook = {price: 21};

newBook = {...newBook, ...updateBook}


// Display updated details
console.log(newBook);

//Lab 4
console.log()
console.log("Lab 4")

interface Customer {
    id: number;
    name: string;
    email: string;
    password: string;
}

// Use Pick
type Picked = Pick<Customer, "name" | "email">

// Use Omit
type Omited = Omit<Customer, "password">

// Create objects
let cus1 : Picked = {name: "John", email : "jh@gmail.com"}

let cus2 : Omited = {id: 1, name : "Alice", email : "al@gmail.com"}


// Display details
console.log("Customer Contact Information:")
console.log(`Customer Name: ${cus1.name}`)
console.log(`Customer email: ${cus1.email}`)

console.log()

console.log("Customer Contact Information:")
console.log(`ID: ${cus2.id}`)
console.log(`Customer Name: ${cus2.name}`)
console.log(`Customer email: ${cus2.email}`)




//Lab 5
console.log()
console.log("Lab 5")

interface Vehicle {
    id?: number;
    brand?: string;
    model?: string;
}

// Use Required and Readonly
type ReqOnly = Required<Readonly<Vehicle>>


// Create vehicle object
const car : ReqOnly = {id: 2342, brand: "Porshe", model: "911 Turbo S"}

// Display vehicle details
console.log("Car details")
console.log(`ID: ${car.id} \nBrand: ${car.brand} \nModel: ${car.model}`)

// Try modifying vehicle brand
// car.id = 1204



//Lab 6
console.log()
console.log("Lab 6")

// Create the log decorator
function log(originalMethod: any, context: ClassMethodDecoratorContext) {
    const methodName = String(context.name);

    // Return a replacement function that logs, then calls originalMethod
    return function (this: any, ...args: any[]) {
        console.log(`Calling ${methodName} with arguments: ${args.join(", ")}`);
        const result = originalMethod.call(this, ...args);
        console.log(`Result: ${result}`);
        return result;
    };


}

// Create the Calculator class
class Calculator{
    @log
    add(a: number, b : number){
        return a + b;
    }

    @log
    multiply(a: number, b : number){
        return a * b;
    }
}


// Call the methods
const calc = new Calculator()

calc.add(5, 5)
calc.multiply(10, 5)



//Lab 7
console.log()
console.log("Lab 7")

interface LibraryItem {
    id: number;
    title: string;
    author: string;
    copies: number;
    isbn?: string;
}

// Derived types: NewItem, ItemUpdate, ItemSummary, CatalogRecord

type NewItem = Omit<LibraryItem, "id">
type ItemUpdate = Partial<NewItem>;
type ItemSummary = Pick<LibraryItem, "title" | "author">
type CatalogRecord = Required<Readonly<LibraryItem>>


// Loan tuple type
type Loan = [itemId : number, borrower : string, days: number];


const inventory: LibraryItem[] = [];
let nextId = 1;

// addItem(), updateItem(), getField()

function addItem(item: NewItem){
    const createLibraryItem : LibraryItem = {id: nextId++, ...item}
    inventory.push(createLibraryItem);
    return createLibraryItem
}

function updateItem(id : number, changes : ItemUpdate) : LibraryItem | undefined {
    const index = inventory.findIndex((i) => i.id == id);

    if(index === -1){
        return undefined
    }

    inventory[index] = {...inventory[index], ...changes}

    return inventory[index];

}

function getField<K extends keyof LibraryItem>(item : LibraryItem , key : K) : LibraryItem[K]{

    return item[key];

}

function toCatalogRecord(item: LibraryItem): CatalogRecord {
    return { ...item, isbn: item.isbn ?? "N/A" };
}



// Add items and print inventory

addItem({ title: "Oppemhiemer", author: "RDJ", copies: 3, isbn: "98918327482" });
addItem({ title: "Percy Jackson", author: "JK", copies: 2 });



// Update copies

let updated = updateItem(2, {copies : 7})
let updated2 = updateItem(2, {isbn : "828491723291"})

console.log();
console.log(`Updated copies of "${updated?.title}": ${updated?.copies}`);
console.log(`Borrowed copies of "${updated2?.title}": ${updated2?.isbn}`);

// 3. Loans as tuples
const loans: Loan[] = [
    [1, "Amit", 14],
    [2, "Priya", 7],
];

// Print loans
console.log();
console.log("Loans:");
for (const [itemId, borrower, days] of loans) {
    let title = inventory.find((i) => i.id === itemId)?.title;
    console.log(`${borrower} borrowed "${title}" for ${days} days`);
}

// Print a read-only catalog record
const record = toCatalogRecord(inventory[0]);
console.log();
console.log(`Catalog Record: ${record.id} | ${record.title} | ISBN: ${record.isbn}`);








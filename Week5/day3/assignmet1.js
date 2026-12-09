//Task 1
console.log("Task 1");
let principle = 10000;
let rate = .3;
let timePeriod = 100;


let simpleInterest = (principle * rate * timePeriod)/100;
let totalAmount = principle + simpleInterest;

console.log(`Total amount: ${totalAmount} | Simple Interest: ${simpleInterest}`);

console.log();
console.log("Task 2");

function isEvenOrOdd(num){
    if(num % 2 === 0){
        return "Even";
    } else {
        return "Odd";
    }
}

console.log(`num 6 is: ${isEvenOrOdd(6)}`);
console.log(`num 11 is: ${isEvenOrOdd(11)}`);

console.log();
console.log("Task 3");

let num1 = 10;
let num2 = 5;
let num3 = 11;

const findTheBiggest = (num1, num2, num3) => {
    if (num1 >= num2 && num1 >= num3) {
        return `The biggest of the three is ${num1}`;
    } else if (num2 >= num1 && num2 >= num3) {
        return `The biggest of the three is ${num2}`;
    } else {
        return `The biggest of the three is ${num3}`;
    }
};

console.log(findTheBiggest(10, 5, 15));


console.log();
console.log("Task 4");

let score = 95;

const getSwitch= (score) =>{ switch(true){
    case (score >= 90) : return console.log("A");
    case (score >= 75 && score < 90) : return console.log("B");
    case (score >= 50 && score < 75) : return console.log("C");
    default: return console.log("Fail");
}
}

getSwitch(score)


console.log();
console.log("Task 5");
let factorial = 3
let result = 1;
for(let i = 1; i < factorial; i++){
    console.log(result *= i);
}

console.log();
console.log("Task 6");

const reverseString = (str) => {
    let reversed = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }

    return reversed;
};

console.log(reverseString("hello"));

console.log();
console.log("Task 7");

let arr = [12, 5, 8, 21, 3];
let sumAll = arr.reduce((sum, num) => sum + num, 0)
console.log(sumAll);
console.log(Math.max(...arr))

let newArr = arr.filter((x) => x % 2 === 0)
console.log(newArr);

console.log()
console.log("Task 8")

const countVowels = (str) => {
    let count = 0;
    const vowels = "aeiou";

    str = str.toLowerCase();

    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            count++;
        }
    }

    return count;
};

console.log(countVowels("hello"));
console.log(countVowels("JavaScript"));
console.log(countVowels("AEIOU"));

console.log()
console.log("Task 9")
const student = {
    name: "Javier",
    rollNo: 101,
    marks: [85, 90, 95],

    getAverage() {
        let total = 0;

        for (let mark of this.marks) {
            total += mark;
        }

        return total / this.marks.length;
    }
};

console.log(`Name: ${student.name}`);
console.log(`Roll Number: ${student.rollNo}`);
console.log(`Marks: ${student.marks.join(", ")}`);
console.log(`Average: ${student.getAverage()}`);

console.log()
console.log("Task 10")

class Employee {
    constructor(name, id, salary) {
        this.name = name;
        this.id = id;
        this.salary = salary;
    }

    displayDetails() {
        console.log(`Name: ${this.name}`);
        console.log(`ID: ${this.id}`);
        console.log(`Salary: $${this.salary}`);
    }
}

class PermanentEmployee extends Employee {
    constructor(name, id, salary, bonus) {
        super(name, id, salary);
        this.bonus = bonus;
    }

    displayDetails() {
        super.displayDetails();
        console.log(`Bonus: $${this.bonus}`);
        console.log(`Total Salary: $${this.salary + this.bonus}`);
    }
}

const employee = new Employee("Javier", 101, 50000);

const permanentEmployee = new PermanentEmployee(
    "Adrian", 102, 60000, 5000
);

employee.displayDetails();

console.log("--------------------");

permanentEmployee.displayDetails();

/*
    AI Prompt for learning first class functions

    I haven't heard of first class functions I want you to explain it to me in the simplest
    form with a simple analogy, then I want you to explain it in its complete form,
    I want to know what it is, why we use it, when to use it
*/

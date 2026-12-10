function calculator(a, b, operation){
    let result = operation(a,b);
    console.log(result);
}

const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => {
    if (b === 0){
        return "Cant divide by zero"
    } else {
        return a / b;
    }

}

calculator(10, -10, divide)
calculator(10, -10, add)
calculator(10, -10, subtract)
calculator(10, 10, multiply)

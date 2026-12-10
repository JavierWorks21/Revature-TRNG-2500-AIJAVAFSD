function calculator(a, b, operation){
    return operation(a,b);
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

console.log(calculator(10, -10, divide))

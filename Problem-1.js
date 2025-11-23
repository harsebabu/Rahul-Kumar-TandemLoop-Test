
class Calculator {
    constructor(a, b, operation) {
        this.a = a;
        this.b = b;
        this.operation = operation;
    }

    calculate() {
        switch (this.operation.toLowerCase()) {
            case "add":
                return this.a + this.b;
            case "sub":
                return this.a - this.b;
            case "mul":
                return this.a * this.b;
            case "div":
                return this.b !== 0 ? this.a / this.b : "Cannot divide by zero";
            default:
                return 
        }
    }
}


const calc = new Calculator(10, 5, "add");
console.log("Result:", calc.calculate());

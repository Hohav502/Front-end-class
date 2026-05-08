"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function add(a, b) {
    return a - b;
}
console.log("A - B:", add(30, 10));
//no impliciteReturns
function greeting(message) {
    if (message == true) {
        return 1;
    }
    return 0;
}
function number(number) {
    if (number == 1) {
        return console.log("Your number is Number one");
    }
    return console.log("0");
}
console.log(greeting(true));
console.log(number(1));
//# sourceMappingURL=function.js.map
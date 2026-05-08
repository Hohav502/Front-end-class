"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const userInfo = {
    id: 202,
    name: "Hav",
    email: "hav@gmail.com",
    welcome: (content) => {
        return `${content} ${userInfo.name}`;
    }
};
// 
console.log("Welcome: ", userInfo.welcome("Hi "));
console.log("ID :", userInfo.id);
console.log("Name: ", userInfo.name);
console.log("Email: ", userInfo.email);
console.log();
//Example slide
let employee = {
    id: 1,
    name: "Hav",
    isActive: true,
    getDetail: function () {
        return `${this.name} is ${this.isActive ? 'active' : 'inactive'}`;
    },
    retire: function (date) {
        console.log(`${this.name} retire on  ${date}`);
    }
};
console.log(employee.id);
console.log(employee.getDetail());
console.log(employee.retire(new Date("2026-03-12")));
//nullable type 
function greeting(message) {
    console.log(`message`);
}
greeting(null);
//# sourceMappingURL=object.js.map
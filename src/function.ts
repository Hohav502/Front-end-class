function add(a:number,b:number){
    return a-b;
}
console.log("A - B:",add(30,10));

//no impliciteReturns
function greeting(message:boolean):number{
    if(message == true){
        return 1;
    }
    return 0;
}
function number(number:number){
    if(number == 1){
        return console.log("Your number is Number one");    
    }
    return console.log("0");
    
}
console.log(greeting(true));
console.log(number(1));

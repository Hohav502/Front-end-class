const userInfo:{
    id: number,
    name:string,
    readonly email: string
    welcome: (content: string) => string
} = {
    id:202,
    name:"Hav",
    email:"hav@gmail.com",
    welcome:(content: string) =>{
        return `${content} ${userInfo.name}`
    }
}

// 
console.log("Welcome: ", userInfo.welcome("Hi "));
console.log("ID :",userInfo.id);
console.log("Name: ",userInfo.name);
console.log("Email: ",userInfo.email);


console.log();

//Example slide

let employee: {
    readonly id:number;
    name: string,
    isActive: boolean;

    getDetail: () => string;
    retire: (date:Date) => void;
}={
    id:1,
    name:"Hav",
    isActive:true,
    getDetail: function(){
        return `${this.name} is ${this.isActive ? 'active' : 'inactive'}`;        
    },
    retire: function(date: Date){
        console.log(`${this.name} retire on  ${date}`);
        
    }
}
console.log(employee.id);
console.log(employee.getDetail());
console.log(employee.retire(new Date("2026-03-12")));


//nullable type 
function greeting (message: string):void{
    console.log(`${message}`);
    
}
greeting(null)






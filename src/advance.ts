// Type Aliases and Unions
type Color = "Black"|"Pink"|"Purple"

type DogInfo ={
    id:number,
    dogName:string
    color: Color
}

const dog1 : DogInfo ={
    id:303,
    dogName:"LiLi",
    color:"Black"
}
console.log("Dog 1: ",dog1);

const dog2 : DogInfo ={
    id:304,
    dogName:"JiJi",
    color:"Pink"
}
console.log("Dog 2: ",dog2);

const dog3 : DogInfo ={
    id:305,
    dogName:"RiRi",
    color:"Purple"
}
console.log("Dog 3: ",dog3);
//Unions

// intersection type in typescript
// 

type Admin ={
    role: string,
    salary: number
}

// type user
type User ={
    username : string
}

//intersection
type Staff= Admin& User

// Create object from intersection type =(staff)
const employee: Staff={
    username:"Hav",
    role:"Admin",
    salary: 2500
}
console.log("Employee: ", employee);



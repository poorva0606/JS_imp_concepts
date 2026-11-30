const numbers = [1 , 2, 3 , 4 ,5 ];

const square = numbers.map((number) =>{
    return number * number;
})

console.log(square);


const fruits = ["apple" , "banana" , "mango" , "grapes"];
const new_fruits = fruits.map((fruit) =>{
    return fruit.toUpperCase();
})

console.log(new_fruits);
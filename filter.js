const numbers = [10 , 20 , 30 , 40 , 50];

const new_nums = numbers.filter((number)=>{
    return number>10;
})

console.log(new_nums);



const arr = [1 , 2, 3 , 4 ,5 , 6, 7, 8, 9, 10];

const even_nums = arr.filter((number)=>{
    return number%2 == 0;
})

console.log(even_nums);
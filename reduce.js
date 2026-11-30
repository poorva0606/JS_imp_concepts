// Accumulator: Stores the result from the previous iteration.
// CurrentValue: The current element being processed.

const numbers = [1 ,2 , 3 , 4 , 5];

const sum = numbers.reduce((accumulator , currentValue)=>{
    return accumulator + currentValue;
})
console.log(sum);

const product = numbers.reduce((accumulator , currentValue)=>{
    return accumulator * currentValue;
})
console.log(product);
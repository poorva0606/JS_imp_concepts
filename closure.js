//closure means an inner function can access the variables of outer function even when the outer function has stopped executing

function outer(){
    let name= "Poorva";

    function inner(){
        console.log(name);
    }

    inner();
}

outer();
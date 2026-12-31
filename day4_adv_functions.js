let myaddition =function(num1, num2)  //annonymus function
{
    return result = num1+num2;
}

console.log(myaddition(20,30))


let myaddfunction = (num1, num2)=>  //arrow function
{
    return result = num1 +num2;
}

console.log(myaddfunction(30,40))

//call back functions

let numbers = [5,10,15,20];

console.log(numbers);

let mynumbers = numbers.map(
    
function(num)  //function(num) - annonymus function and also called callback function
{
    return num*2;
}

)

console.log(mynumbers);

//arrow call back function

let number = [5,10,15,20];

console.log(numbers);

let mynumber = numbers.map((num)=>  //function(num) - arrow annonymus function, map is called callback function
{
    return num*2;
})

console.log(mynumber);


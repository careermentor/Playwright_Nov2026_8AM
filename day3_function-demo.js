function display()
{
    console.log("this is Java Script functions");
}

display();

display();

function add()
{
    let num1=20;
    let num2=30;
    let result = num1+num2
    return result
    //console.log("sum of 2 numbers: " + result)
}

console.log(add()); //error

console.log("-----------------")

function addition(num1, num2)
{
   let result = num1+num2;
  
   return result;
}

console.log(addition(30,40));  //success

addition(40,50);

//functions with return type

let abc = function sum(num1, num2)
{
   let result = num1+num2;
    return result;
}

//console.log(sum(25,35));

console.log(abc(15,20))
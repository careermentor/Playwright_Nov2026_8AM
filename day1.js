console.log("hello java script");

//java is OOPL. only Java 8 onwards - Functional
//Python is OOPL, functional 
//JS is OOPL, functional 

let subject='JS';  //variable
subject='Python';

console.log(typeof(subject));
console.log(subject);

subject=10;

console.log(typeof(subject));
console.log(subject);

const automation='PW';  //constant
//const automation='Sel';
console.log(automation);

let tools = ['SEL','PW','CP']; //array of object (set of data)
console.log(typeof(tools));
console.log(tools);

let students ={"name":"Fatima"};  //object (key value pair)
console.log(typeof(students));
console.log(students);


//Data types in JS
//1. Primitive data types - string, number, boolean, null, undefined, symbol
//2. Non-primitive data types - object, array, function
//write a program to reverse a string in JS


let str = "hello";
let reversed = str.split("").reverse().join("");
console.log(reversed);

//write a program to check if a number is prime or not in JS

function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}


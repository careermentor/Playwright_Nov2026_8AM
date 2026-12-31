import {sum,subs,mul,div,sq} from "./calc.js"

let students=
{
    name:"John",
    age:25,
    loc:"USA",
    skills:["SEL","PW"]
}

//console.log(students.name);
//console.log(students.skills[0]);

console.log(sum(20,30));
console.log(subs(20,40));
console.log(mul(30,40));

console.log(div(20,6))

console.log(sq(20))

//write a function which calculates the area of a rectangle and returns the value
function areaOfRectangle(length,breadth)
{
    return length*breadth;
}

console.log(areaOfRectangle(10,5));


//write a function which will revser the string and return the value
function reverseString(str)
{
    return str.split("").reverse().join("");
}

console.log(reverseString("Hello, World!"));
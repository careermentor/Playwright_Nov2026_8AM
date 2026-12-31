let age=15;
let iselligible= (age>=18)
if(iselligible)
{
    console.log("allowed to get DL" + age)
}

else
    {
        console.log("not allowed")
    }



//array

let arr = ["SEL","PW"];
console.log(arr);

console.log(arr[0]);

arr.unshift("QTP");  //add in the existing array at the start of the array
console.log(arr);
arr.shift();// remove from the start
console.log(arr);

console.log(arr);

arr[0]=22;
console.log(arr[0]);
console.log(arr);

let st_details = ["Dhana", "USA",true, 12, "22-10-2020"];
console.log("print lengh of the array" + st_details.length);

st_details.push("10000"); //new data in the existing array at the end
console.log(st_details);
st_details.pop();  //to remove from the last
console.log(st_details);

console.log(st_details[3]);

//Array of array

let list_students=
[
    ["Student1",10, true],
    ["Student2",12, false],
    ["Student3",8, true]
]

console.log(list_students)

console.log(list_students[2][0]);

//addition/merging

let num1=20
let num2=30
let num3=num1 + num2  //+ -> addition if both the parameters are numeric else it will do concatenation
console.log(num3)

let data = "ABC";
console.log(`${num1} and ${num2} and final sum is ${num3}`); //using backstick

let tool = "Selenium";
console.log(tool.substring(0,4)); //0,1,2,3
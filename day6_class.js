class Student
{

    //global variable
    name= "Saurabh";
    name="Aayush";

    age;

    getStudentDetails()
    {
        console.log(this.name);
        console.log(this.age);
    }

    addition(num1, num2)  //num1, and num2 are local variable
    {

        let loc = "hyd";
        console.log(loc);

        let result = num1+num2;  //let here is called to declare local variable
       // result = num1-num2;
        console.log(result);

        const age = 40;

    }

}


const John = new Student();
John.name="John";
John.age=40;

John.getStudentDetails();


let David = new Student();
David.name='David';
David.age=35;



David.getStudentDetails();

console.log("----------");

let cal = new Student()
cal.addition(30,40);


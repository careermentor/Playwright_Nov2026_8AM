class QA1
{

    name="John";
    name="David";

    //JS does not support overloading

    add(num1, num2)
    {
        let result = num1+num2;
        console.log("sum of 2 numbers" + result);
    }

     add(num1, num2, num3)
    {
        let result = num1+num2+num3;
        console.log("sum of 3 numbers: " + result);
        
    }
}

class QA2 extends QA1
{
    add(num1, num2, num3)
    {
        let result = num1*2+num2*2+num3*2;
        console.log("sum of 3 numbers: " + result);
        
    }
}

let t1 = new QA1();
t1.add(20,30,40);
console.log(t1.name);

let t2 = new QA2();
t2.add(30,40,50);

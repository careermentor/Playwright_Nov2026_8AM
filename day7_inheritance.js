class QA1
{



    add(num1, num2)
    {
        let result = num1+num2;
        console.log("sum of 2 numbers" + result);
    }

     add(num1, num2, num3)
    {
        let result = num1+num2+num3;
        console.log("sum of 3 numbers" + result);
    }
}

class QA2
{
    name = "David";

    constructor()
    {
        super();
        console.log("this is QA2 constructor")
    }
     subs(num1, num2)
    {
        let result = num1-num2;
        console.log("subs of 2 numbers" + result);
       
        console.log(this.name);  //David
       
        console.log(super.name);  //John
    }
}

class QA3 extends QA1
{

     mul(num1, num2)
    {
        let result = num1*num2;
        console.log("mul of 2 numbers" + result);
    }
}


let t1 = new QA1();
t1.add(20,30);
/*
console.log("single or simple inheritance")

let t2 = new QA2();
t2.add(40,50);
t2.subs(40,50);

console.log("hierarchical inheritance")


let t3 = new QA3();
t3.add(40,50);
//t3.subs(40,50);
t3.mul(30,40);
*/



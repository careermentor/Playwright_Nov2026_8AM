class QA1
{
    #name="Santosh";  //private
    loc="Hyderabad";
    

    #displaysalary()
    {
        let salary=10000;
        console.log(salary)
    }

    displayname()
    {
        console.log(this.#name)
    }

     getSalary()
    {
          this.#displaysalary()
    }


    getName()
    {
        return this.#name;
      
    }

   
    setName(name)
    {
        this.#name=name;
    }

}

let q1 = new QA1();

console.log(q1.loc);

//console.log(q1.getName())

//q1.displayname();

q1.setName("David");
console.log(q1.getName()); //David

q1.getSalary();

//console.log(q1.loc)
q1.loc="Mumbai";
console.log(q1.loc)




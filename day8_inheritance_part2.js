class Student
{
    name = "John";

    
}

class AutomationStudnet extends Student
{
    

    name = "David";

    displayname()
    {
        console.log(this.name); //David
        console.log(super.name); //John
    }

    
}

let at = new AutomationStudnet();
at.displayname();
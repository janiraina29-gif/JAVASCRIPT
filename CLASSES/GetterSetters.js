class Employee{
constructor (name, salary){
this.name=name;
this._salary = salary;
}

//defining getter: 
get salary (){
return this._salary;
}

//defining setter:
set salary (value){
if (value<0){
    throw new Error ('Salary cannot be negative.');
} else{
    this._salary = value;
}
}
}

//creating object:
let emp1 = new Employee ("Rahul", 50000);
console.log (emp1.salary);
emp1.salary = 60000;
console.log (emp1.salary);
emp1.salary = -60000;
console.log (emp1.salary);
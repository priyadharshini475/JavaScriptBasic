
var a=10
console.log(a);

// var is not a block scope
{
    var b="Priya"
    var c="Mona"
    console.log(b+c);
}
   console.log(b);

// let and const is a block scope
{
    const name1="mona"
    let name="priya"
    console.log(name+" "+name1);

}
  //  console.log(name+" "+name1); -->It's not possible

// const in Arrays and object
const arr1= ["Apple","Mango","Orange"]
arr1[0]="Papaya"
console.log(arr1);

const obj={
    name:"priya",
    department:"ECE",
    year:"2020-2024",
    section:"BE",
     }
    console.log(obj.department);

    obj.department="CSE"
    console.log(obj.department);

  //  To determine the datatype
    console.log(typeof("priya"));
    let z;
    console.log(typeof(z));
    z=""
    console.log(typeof(z));

    //Function
    function multiplication(a,b){
        return a*b
    }
    console.log(multiplication(2,3));

    let addition= function(a,b){
        return a+b;
    }
    console.log(addition(5,10));

    //Arrow Function
    let subtraction=(a,b)=>a-b;

    console.log(subtraction(10,5));

    let print=(name1,name2)=>{
        console.log(name1);
        console.log(name2);
    }
    print("priya","suvetha");

    //Objects
    let student={
        firstName:"Priya",
        lastName:"dharshini",
        fullName: function(){
          return this.firstName+this.lastName;
        }
    }
    //Here dummy is not a copy, the object dummy is student
     let dummy=student
    dummy.firstName="suvetha"
    console.log(student.fullName()); //Output is suvethadharshini

    //Nested Object
    let person={
        name:"Abi",
        age:18,
        color:"White",
        car:{
            car1:"Maruti",
            car2:"BMW",
            car3:"Hyundai"
        }
    }
    console.log(person.name+" has the car "+person.car.car1 );

// Access the property of an object in a loop
 let car={
    model:"3",
    color:"Black",
    seat:"6"
 }
 let temp="";
 for(let x in car){
    temp+=" "+car[x]
 }
  console.log(temp);
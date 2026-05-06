class Human{
    // properties
    age=13;
    #wt=60;
    // #=used to declared the private class which is onlyy accesible inside the class
    ht=180;



    // behaviour
    walking(){
        console.log("I Am Walking", this.#wt);
    }
    running(){
        console.log("I Am runing");
    }


get fetchWeight(){
    return this.#wt;

}
set modufyWeight(val){
    this.#wt = val;
}
}
let obj = new Human();
console.log(obj.age);
// 13

obj.walking();

//  I Am Walking  60
// getter and setter is used to acces the private field outside the class


// constructor

// used to initiliaze the value inside the class

class Human{
     age=13;
     #wt=60;
     ht=180;
     constructor(newEdge,newHeight,newWeight){
        this.age = newAge;
        this.ht = newHeight;
        this.#wt = newWeeight;

     }

  walking(){
        console.log("I Am Walking", this.#wt);
    }
    running(){
        console.log("I Am runing");
    }


get fetchWeight(){
    return this.#wt;

}
set modufyWeight(val){
    this.#wt = val;
}
}
// let obj = new Human(50,190,58);
// console.log(obj.ht);
// o/p 190
console.log(fetchWeight());
// o/p 58
// get is used to aacess the private block

obj.walking();



// default parameters

// allow to used functions with default value

// function SayName(MyName = Prabhu Deva){
//     console.log("My Name is: ",myName);
// }
// SaymyName("Snehal");
// o/p=prabhu Deva\ if default value is not threre then the snehal will print


function SayName(fname = "uday", lName = fname.toUpperCase()){
    console.log("My Name is :" ,fName," ",lName);
}
SayName("Love");
// o/p=love    LOVE

// to check the diffault parameter you have sent it is object or not
function solve(value){
    console.log("hello janeman",Value);
}

solve("Love")


function solve(value = {age:15,wt:90,ht:190}){
     console.log("hello janeman",Value);
}
solve();
// o/p age:15,wt:90,ht:190


function solve(value = ["Love","Rahul","kunal"]){
     console.log("hello janeman",Value);
}
solve();
// ["Love","Rahul","kunal"]




function solve(value = "Rahul"){
     console.log("hello janeman->",Value);
}
solve(null);
// o/p=heloo janeman null




function solve(value = "Rahul"){
     console.log("hello janeman",Value);
}
solve(undefined);
// o/p=hello janeman Rahul



function getAge(){
    return 190;
}
function utility(name,age){
    console.log(name," ",age);


}
utility(Love,25);
// o/p Love  25



function getAge(){
    return 190;
}
function utility(name = "Love",age = getAge()){
    console.log(name," ",age);


}
utility();
// Love   190
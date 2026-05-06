// hoisting= which shiftas the fun to the top of the current scope
SayMyName("Snehal");
function SayMyName(finalName){
    console.log(finalName);
}
// o/p=Snehal
// in var hoisting only daclration moves to the top not the value we assigned to it
console.log(age);
var age = 25
// here var age will shioft at the top but not 25


let age = 25;
console.log(age);
// we cannot move the console above the age because it is only possible in the variable not in let & const


// function SayHello();
// function SayHello(){
//     console.log("Hello Jee,Kaise Ho Sare Aap");
    // o/p = Hello Jee,Kaise Ho Sare Aap
// }


// function SayHello();
// let SayHello = function () {
//     console.log("Hello Jee,Kaise Ho Sare Aap");
//     // o/p it gives error in function expression
// }

// class Human{

// }
// const object1 = new Human();
// in these case you cannot hoist the function because 1st we have to declare the class then we create an object


let greet = function(){
    console.log("Greeting For The Day")
}
greet();
// o/p= Greeting For The Day

function greetMe(greet, fullname){
    console.log("hello ",fullName);
    greet();}
    function greet(){
        console.log("Greeting For The Day");
    }
greetMe(greet, "Babbar");
// hello Babbar
// Greeting For The Day

// returning of the functions
// function solve(number){
//     return function(number){
//         return number*number;

//     }
// }
// let ans = solve(5);
// let finalAns = ans(10);
// console.log(finalAns);
// o/p=100


// functions in the datastructure
// const arr = [
//     function(a,b){
//         return a+b;
//     },
//     function(a,b){
//         return a-b;
//     }
//     function(a,b){
//         return a*b;
//     }
// ];
// let first = arr[0];
// let ans = first(5,10);
// console.log(ans);
// // o/p=15
// let first = arr[1];
// let ans = first(5,10);
// console.log(ans);
// // o/p=-5
// let first = arr[2];
// let ans = first(5,10);
// console.log(ans);
// // o/p=50



let obg = {
    age:25,
    wt:36,
    ht:170,
    greet: ()=>{
        console.log("hello maharashtra");
    }
}
console.log(Obj.age);
obj.greet();
// o/p=25
// hello maharashtra


// function expressions


console.log(greet);
let greet = function(){
    console.log("namste maharashtra");

}
// it gives error

function SayMyName(){
    console.log("snehal Santosh")
}
SayMyName();
// o/p  snehal Santosh

function printCounting(){
    for (let i=1;i<=100;i++){
        console.log(i);
    }
}
printCounting();
// o/p  1-100

function printNumber(num){
    console.log("printing number:",num);
}
printNumber(4);
// o/p  printing number: 4   ,here num=parameter & 4 is argument

function getAverage(num1,num2){
    let avg = (num1 + num2)/2;
    console.log("Average: ",avg);
}
getAverage(3,70);
// o/p :  36.5

// return functions
function getSum(a,b,c){
    let sum = a + b + c;
    return sum;

}
let ans = getSum(1,2,3);
console.log("printing sum: ",ans);
// o/p  printing sum: 6


function getMyName(firstName , lastName){
    let fullName = firstName +" "+ lastName;
    return fullName;
}
let fullName = getMyNmae("snehal","Santosh");
console.log("full Name: ", fullName);
// o/p :  Snehal Santosh


function GetMultilication(a,b){
    return a*b;

}
// let ans = GetMultilication(2,10)
// console.log(ans);
// o/p:20

let SquareNumber = function(num){
    let ans = num**2;
    return ans;
}
// let ans = SquareNumber(5);
// console.log(ans);
// o/p: 25

function getExp(x,y){
    let ans = x**y
    return ans;

}
console.log(getExp(2,10));
// o/p:1024


// function getExp(x,y)  => {
//     let ans = x**y
//     return ans;

// }
console.log(getExp(2,10));
// o/p:1024
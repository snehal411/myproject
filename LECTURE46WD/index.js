// global scope 
// using global scope we can acces value anywhere like by let ,const,etc
var age = 15;
console.log(age);
// 15
{
   console.log(age); 
}
// 15
// 15
if (true){
    console.log(age);
}
// 15
// 15
// 15
for (let i=0;i<2;i++){
    console.log(age);
}
// 5 times 15
function SayHello(){
    console.log("hii",age);
}
SayHello();
// hi  15


// function Scope

function SayHello(){
    var Fullname = "Earth";
    console.log("HEllo Dunia",name);

}
SayHello();
// o/p=HEllo Dunia Earth,if you create nay variable inside the curly brackets then it only accesible for these brackets only


// blocked Scope
{
    var height = 180;
}
console.log(height);
// o/p=180,here it will accessible outside of the block also

{
    let age = 180;

}
console.log(age);
// 180,it will be accesible only for the block only
// let,const variblr are block scope


// temporal Dead zone,these is the temporal dead zone because before daclaring the variable we are going to acces it
console.log(marks);
let marks = 180;
console.log(marks);
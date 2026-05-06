// let obj ={
//     name : "snehal",
//     age : 21,
//     weight : "60kg",
//     height : "5.1 ft"
//     greet : function(){
//         console.log('hello how are ypou all ');

//     }
// };
// console.log(obj)
// obj.greet();
// console.log(typeof(obj))
// o/p= { name:'snehal' ,age:21, weight:60kg, height:5.1ft
//  greet:[function:greet]}
//  o/p=hello  how are you all



// creation of array

// let arr = [1,2,3,4,5];

// o/p=[1,2,3,4,5]

// arrray constructor

// let brr = new Array('snehal',1,true);
// brr.push('snehal');
// 1st it add snehal in the last
// brr.pop();
// it will remove the snehal from the last of the array
// brr.shift();
// remove 1st element from the array, i.e 1
// brr.unshift("snehal santosh");
// add element snehal santosh to the leftmost
// brr.push('20');
// brr.push('40');
// brr.push('70');
// console.log(brr.slice[2,4]);
// console.log(brr);
// o/p=[true,20]
// o/p= ['snehal santosh',1,true,20,40,70]
// brr.splice(1,2,'prash');
// o/p= ['snehal santosh','prash',true,20,40,70]
// console.log(brr);
// o/p = ['snehal',1,true]

// console.log(typeof(arr));
// o/p=object

// indexing in array
// console.log(arr[1]);
// o/p=2


// #map function

// let arr = [10,20,30];
// arr.map((number,index) => {
//     console.log(number);
//      console.log(index);
//  })
//  o/p
//  10
//  0 
//  20
//  1
//  30
//  2

// arr.map((number) => {
//     console.log(number+1);
// })
// o/p 11
// 21
// 31

//  let ansArray = arr.map((number) => {
//     return number*number;
// })
// console.log(ansArray);
// o/p =  [100,400,900]

// filter functioh

// let arr = [10,20,30,11,21,44,51];
// let evenArray = arr.filter((number) => {
//     if(number%2 === 0){
//         return true;

//     }
//     else{
//         return false;

//     }
// })
// console.log(evenArray);
// o/p = [10,20,30,44]

// let arr = [1,2,'snehal','supriya',null];
// let ans = arr.filter((value) => {
//     if(typeof(value) === 'String') {
//         return true;

//     }
//     else{
//         return false;

//     }
// })
// console.log(ans);
// o/p=['snehal','supriya']



// reduce method
// let arr = [10,20,30,40];
// arr.reduce((acc,curr) => {
//     return acc + curr;
// }
// , 0);
// console.log(ans);
// o/p=100


// sorting of array
// let arr = [9,4,10,3,2,5,1];
// arr.sort();
// console.log(arr);
// o/p=[1,2,3,4,5,9,10]
// console.log(Array.indexOf(9));
// o/p=5


// for each loop
// let arr = [1,2,3]
// arr.forEach((value,index) => {
//     console.log("Number:",value, "Index:",index);
// })
// o/p
// Number: 1      Index:  0 
// Number: 2      Index:  1
// Number: 3      Index:  2

// for in looop
// let obj ={
//     name : "snehal",
//      age : 21,
//      weight : "60kg",
//      height : "5.1 ft"
//      greet : function(){
//          console.log('hello how are ypou all ');

//      }}
//      ;
//      for(let ley in obj){
//         console.log(key," ",obj[key]);
//      }
    //  o/p:
    //  name snehal
    //  age 21
    //  height 5.1
    //  wight 60
    //  greet [function:greet]

    // for off loop
   

    // let fullName = 'snehal';
    // for(let val of fullName){
    //     console.log(val);

    // }
    // o/p
    // s
    // n
    // e
    // h
    // a
    // l

// arrays with function
    // let arr= [10,20,30,40,50]
    // function getSum(arr){
    //     let len = arr.length;
    //     let sum = 0;
    //     for(let index=0; index<len; index++){
    //         sum = sum + arr[index];

    //     }
    //     return sum;
    // }

    // let totalSum = getSum(arr);
    // console.log(totalSum);
    // o/p
    // 150

    // or

// let arr= [10,20,30,40,50]
// function getSum(arr){
//     let sum = 0;
//     arr.forEach((value) => {
//         sum = sum + value;
//     })
//     return sum;
// }
// let totalSum = getSum(arr);
// console.log(totalSum);
// o/p 
// 150


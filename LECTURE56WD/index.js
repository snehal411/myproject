// let firstPromise = new Promise((resolve,reject) => {
// console.log("Snehal");
// resolve(1000);
// });


// function SayMyName(){
//     console.log("My Name Is Snehal Santosh Auti");

// }
// setTimeout(SayMyName,10000);

//Asynchronous Code Example 

let promise1 = new promise((resolve,reject) => {
    let success = true;
    if (success){
        resolve("promise fufilled");
    }
    else{
        reject("promise rejected");
    }
});

promise1.then((message) => {
    console.log("first msg:" + message);
    return "Promise fulfilled second message";

}).then((message)=> {
    console.log("second msg: " + message);
    return "promise fulfilled third message"
}).tehn((message)=>{
    console.log("third msg: " + message);
})
promise1.then((message) => {
    console.log("then ka ,message is " + message);

}).catch((error) => {
    console.log("error: " + error);

})

// error console

let promise2= new promise((resolve,reject) => {
    let success = false;
    if (success){
        resolve("promise fufilled");
    }
    else{
        reject("Internal Server Error");
    }
});

promise1.then((message) => {
    console.log("first msg:" + message);
    return "Promise fulfilled second message";

}).then((message)=> {
    console.log("second msg: " + message);
    return "promise fulfilled third message"
}).tehn((message)=>{
    console.log("third msg: " + message);
})
promise1.then((message) => {
    console.log("then ka ,message is " + message);

}).catch((error) => {
    console.log("error: " + error);

})


let promise3 = new Promise((resolve,reject) => {
    setTimeout(resolve,1000,"first");

})
let promise4 = new Promise((resolve,reject) => {
    setTimeout(resolve,2000,"Second");
})
let promise5 = new Promise((resolve,reject) => {
    setTimeout(resolve,3000,"Third");
})



Promise.all([promise1,promise2,promise3])
// promise @returns-A Promise for the Completion of whic ever 
// .then(values) => {

// console.log(values);

// }
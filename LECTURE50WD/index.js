// compiled time error
// syntax error
// console.log{1

    // runtime error
    // console.log(x);
    // here x is undefined so it is runtime error

    try{
console.log("try block starts here");
console.log(x);
console.log("Try Block Ends Here");
    }
    catch(e){
        console.log("I Am Inside The Catch Block")
        console.log("your error is here:",err);


    }
    // try block starts here
    // I Am Inside The Catch Block
    // your error is here:x is not defined
    finally{
        console.log("I Will Run Everytime,As I Completely Blocked")

    }
//    I Will Run Everytime,As I Completely Blocked


// lets create a custom error
try{
    // referencr error
    console.log(x);

}
catch(err){
    throw new Error("pahila declare kR AANI MAG print kar");
}
// pahila declare kR AANI MAG print kar");



let errorCode = 100;
if(errorCode == 100){
    throw new Error("Invalid Json");
}
// Error:Invalid Json
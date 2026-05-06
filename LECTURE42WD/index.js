// for loop
for( let i=1;i<=10;i++){
console.log("snehal");
}
// these prints snehal for 10 times

for (let i=1;i<=5;i++)
{
    console.log(i);
}
// ans will be 1 2 3 4 5

for(let i=5;i>0;i++){
    console.log(i);

}
// it decrements values ans will be  5 4 3 2 1

// for(let i=1;i<=6;i++)
// {
//     if(i==4){
//         break;

//     }
//     else{
//         console.log(i);
//     }
// }
// ans will be 1 2 3 

// for (let i=1;i<=4;i++)
// {
//     if(i==3)
//         continue;
//     else{
//         console.log(i);
//     }
// }
// ans will be 1 2 4,continue skips current itration and go to next itreation



// while loop
// let i=1;
// while(i<=10){
//     console.log("snehal");
//     i++;
// }
// prints 10 times snehal

// let  i = 1;
// while(i<6){
//     console.log(i);
//     i++;

// }
// prints 1-5


// let i=5;
// while{
//     console.log(i);
//     i--;

// }
//  prints 5-1

// let i=1;
// while(i<5)
// {
//     if(i==3)
//         break;
//     else
//         console.log(i);
//         i++
    
// }
// prints 1 2


// let i=1;
// while(i<5){
    // by giving i++ condn 1 st we can avoid the infinite looping in the program
    // console.log("snehal");
    // if (i==3){
    //     i++;
    //     continue;
    // }
    // else 
    // console.log(i)
    // i++;
// }
// prints 1 2 4


// do-while loop
// let i=1;
// do{
// console.log("snehal");
// i++;
// }while(i<=10);
// prints 10 times snehal


// let i=1;
// do{
//     console.log(i);
//     i++;

// }while(i<6);
//     // prints 1-5

// let i=5;
// do{
//     console.log(i);
//     i--;

// }while(i>0);
// prints 5-1




// let firstName = "snehal"
// let lastName = "Auti"
// let name = `snehal
// santosh
// auti
// i love my family soo much `; 
// // `` these is back tick using it we can write string in multiple line
// console.log(name);

// let firstName = new String("snehal auti");
// console.log("firstName");

// these is the another way to write a string



// concatination
// let op1 = 'English';
// let op2 = 'Marathi';
// let ans = op1 + op2;
// console.log(ans);
// ans EnglishMarathi

// // using  backtick
// let op1 = 'English';
//  let op2 = 'Marathi';
// let finalAns = `${op1} ${op2}`;
// console.log(finalAns);
// ans will be the Engish Marathi because of the $ 


// let op1 = 'English';
//  let op2 = 'Marathi';
//  console.log(op2.length);

//  o/p=7

// let op1 = 'English';
// let op2 = 'Marathi';
//  console.log(op2.toUpperCase());
//  console.log(op1.toLowererCase());
//  ans will be 1)MARATHI,2)english

// indexing

// let str = "snehal"
// console.log(str.substring(2));
// ans = ehal
// console.log(str.substring(2,4));
// // ane = eh, last caharacter will not print

// splitting of thee string
// let sentence = "hello guyss how are you";
// let words = sentence.split(' ');
// console.log(words);
// o/p ['hello' , 'guyss' , 'how' , 'are' , 'you']

// use of backslash
// let sentence = "hello \"how\" are you";
// console.log(sentence);
// o/p hello "how" are you

// let sentence = "hello \\how \\are \\you";
// let words = sentence.split('\\');
// console.log(words);
// o/p = ['hello' , 'guyss' , 'how' , 'are' , 'you'] , two hashes used to break sentence into words

// console.log(words.join(','));
//  o/p hello , guyss , how , are , you



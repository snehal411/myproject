// arithmetic operator

let a=3;
let b=5;

console.log(a*b);

// assignment operator or short hand notation
a=a+10;
console.log(a);

a=a-2;
console.log(a);


// comparision operator

console.log(5 >= 5);
// ans will be true

// loose eqality(it compares value if it is same then is returns true)
console.log('5' == 5);
// strict eqality (it returns true  only when there is value of same datatype will be same)
console.log('5' === 5);


let age=25;
let status1 = (age > 18) ? 'i can vote' : 'i cant vote';
console.log(status1);

// logical operator

let ans = (true && false && true)
// ans will be false
console.log(ans);
let ans = (true || true || false)
// ans is true
console.log(ans);

let ans = !(false);
console.log(ans);
// ans is true


// trithy falsy

console.log(false || 'babber');
// ans true

console.logg(false || 7 || 11 || 18)
// ans will be 7 no need to go next


// bitwise operator
console.log(2 & 5);
// ans is 0

console.log(2 | 5)
// ans is 7


console.log(~(0));
// ans is -1

console.log(2 ^ 2);
// ans is 0 because it is XOR

console.log(10 >> 1);
// ans is 5

console.log(10 << 1);
// ans is 20

// conditionals if else
 let age = 25;
if(age >= 18){
    console.log("can vote");
}
else{
    console.log("cannot vote")
}
// ans is can vote


// if-else-if condition
let number = 4;
age=16;
if(number == 1){
    console.log('A');

}
else if(number == 2){
    console.log('B');

}
else if(number == 3){
    console.log('C');

}
else if(number == 4){
    if(age > 18){
        console.log('i can vote')
    }
    console.log('D');
    
}
else{
    console.log('E');

}

// using switch case to avoid errors

let number = 3;

switch(number){
    case 1:console.log('A');
    break;
    case 2:console.log('B');
     break;
    case 3:console.log('C');
      break;
    

    case 4:console.log('D');
      break;
    default:console.log('F');
}
// ans will be C




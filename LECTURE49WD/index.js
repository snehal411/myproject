console.log(Math.PI);
// 3.1415926535879
console.log(Math.max(60,30,24,700,6143,99));
// 6143
console.log(Math.min(60,30,24,700,6143,99));
// 24
console.log(Math.round(1.6));
// 2
console.log(Math.floor(1.9));
// 1,it prints its nearest smallest integer
console.log(Math.ceil(1.9));
// 2,it prints its nearest greatest integer
console.log(Math.abs(-5));
// 5
console.log(Math.random());
// it prints nay random no betweem the 0-1
console.log(Math.sqrt(5));
// 2.234
console.log(Math.pow(2,10));
// 1024

// date function

let curr = new Date();
console.log(curr);
// 2025-11-19 12.39.2341

let date = new Date('June 20 1998  7:16');
// June 20 1998  7:16


let newDate = new Date(1998,5,20,7);

// June 20 1998  7:16
console.log(newDate);
console.log(newDate.getDay());
// 6(saturday)

console.log(newDate.getFullYear());
// 1998
console.log(newDate.setFullYear(2005));
console.log(newDate);
// 2005
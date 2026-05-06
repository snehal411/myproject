// dynamic nature of the object

let obj  = {
    age:12,
    wt:68,
    ht:180,

};
console.log(obj);
obj.color = "white";
console.log(obj);
// o/p ={age:12,wt:68,ht:180,color:'White'}

// object cloninig using spread

// let src  = {
//     age:12,
//     wt:68,
//     ht:180,

// };
// let dest = {...src};
// console.log("src:",src);
// console.log("dest:",dest);
// src: {age:12,wt:68,ht:180}
// dest: {age:12,wt:68,ht:180}
// if we chnage in the src then dest doesnt chnage


// assigning in the clonning
// let src  = {
//     age:12,
//     wt:68,
//     ht:180,

// };
// let dest = Object.assign({},src);

// console.log("src:",src);
// console.log("dest:",dest);
// o/p
// src: {age:12,wt:68,ht:180}
// dest: {age:12,wt:68,ht:180}


// let src  = {
//     age:12,
//     wt:68,
//     ht:180,

// };
// let src2 = {
//     value:101,
//     name: "Snehal Auti"
// }
// let dest = Object,
// assign({}, src, src2);
// src.age = 90;
// o/p  
//  src: {age:90,wt:68,ht:180}
// dest: {age:12,wt:68,ht:180,value:101,name:"Snehal Auti"}




// iteration clonning
let src  = {
    age:12,
    wt:68,
    ht:180,

};

// let dest = {};
// for (let key in src){
//     let newKEY = key;
//     let newValue = src[key];
//     // insert newKEY and value in dest and create a clone
//     dest[newKey] = newValue;

// }
// console.log("src:",src);
// console.log("dest:",dest);
// output
// src: {age:90,wt:68,ht:180}
// dest: {age:12,wt:68,ht:180}

// code1
const t1 = performance.now()
for(let i=1;i<=100;i++){
    let para = document.createElement("p");
    para.textContent = "this is para" + i;
    document.body.apppendChild(para);
}
const t2 = performance.now();
console.log("total time by code 1:" + (t2-t1));

// 0.5sec


// code 2
const t3 = performance.now();
let mydiv = document.createElement("Div");
for(let i=1;i<=100;i++){
    let para = document.createElement("p");
    Para.textContent = "this is para" + i;
    mydiv.appendChild(para);
}
documentbody.appendChild(mydiv);
const t4 = performance.now();
console.log("total time by code 2: " + (t4-t3));
// it returns time required to run the program
// 0.09 sec


// best code
let fragment = document.createDocumentFragment();
for (let i=1;i<=100;i++){
    let para = document.createElement("p");
    para.textContent = "this is para " + i;
    // no reflow and repaint for the below line
    fragment.appendChild(para);
}
// the below line takes 1 reflow and 1 repaint
document.body.appendChild(fragment);

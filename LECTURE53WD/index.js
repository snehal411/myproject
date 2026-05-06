// let fpara = document.getElementById("fpara");
// fpara.textContent = "hello Snehal"
// function changeText(event){
//     comsole.log(event);
//     let fpara = document.getElementById("fpara");
// fpara.textContent = "hello Snehal"
// }
// let fpara = document.getElementById("fpara");
// fpara.addEventListener("Click", changeText);
// when you click on the hello jee it turns into hello Snehal

// fpara.removeEventListener("Click", changeText);
// there is no change

// let anchorElement = document.getElementById("fanchor");


// anchorElement.addEventListener("Click",function(event){
//     event.preventDefault();
//     anchorElement.textContent = "Click done bhai"
// });
// removes text of anchor tag an dits default behaviour also


// let paras = document.querySelectorAll("p");

function alertPara(event){
    if(event.target.nodeName === "SPAN"){
    alert("you have clicked on para: " + event.target.textcontent);
}}

// for (let i=0; i<paras.length;i++){
// let para = paras[i];
// console.log("eventListner added");
// para.addEventListner("Click",alertpara);
// }


let mydiv = document.getElementById("Wrapper");
document.addEventListener("Click",alertPara);
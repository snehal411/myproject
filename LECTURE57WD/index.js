// async function getData() {
//     setTimeout(function(){
//         console.log("I am Inside The Set Timeout Block")
//     },30000);
// }
// getData();


// Await---?
// fetch API


// get request - async
// async function getData(){
//     let responce =await fetch("https://jsonplacementholder.typecode.com/todos/1");

//     // parse json - async
//     let data = await responce.json();
//     console.log(data);
// }
// scenario:
// prepare url / api endpoint -> sync
// fetch data --> network call->asynd 
// process data->sync

const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
const url = "https://example.org/post";

const options = {
    method: "Post",
    body: JSON.stringify({username:"example"}),
    headers: myHeaders,
};
async function getData(){
    const responce = await fetch(url);
    let data = await responce.json();
    console.log("My data responce: ",data);
}

async function postData(){
    const responce = await fetch("https://dummyjson.com/posts/add",{
        method:"POST",
        headers:{"content_Type": "application/json"},
        body: JSON.stringify({
            title: "I am in love with someone.",
            userID: 5,
            // other post data
        })
    });
    let data = await responce.json();
    console.log("My data responce: ",data);
}
async function processdata(){
await postData();
await getData();
 

}
processdata();

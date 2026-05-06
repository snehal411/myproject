

let name = "manish";


function outerfunction(){
 {   let name = "Snehal";
     }    //let -> block scoped
    function innerfunction(){
        // display name is the inner function ,that forms a closure
       let name = "sneh";
        console.log(name);  //use variable decalred in the parent function 

    }
    displayName();

}
init();
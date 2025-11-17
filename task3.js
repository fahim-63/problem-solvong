


function counted (names){
    
    let name = [];


    for(let one of names ){
        if(name.includes(one) ){
           name++
        }
    }
return name;

}
let output = counted("My name is fahim farhan tanvir")
console.log(output);
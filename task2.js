// let numbers = [5,6,11,12,98,5,11,12,78];

// function repeated (numbers){
// let newOne = [];
// for(let number of numbers){
//     if(newOne.includes(number) === false){
//         newOne.push(number)
//     }
// }
// return newOne;

// }
// let output = repeated(numbers);
// console.log(output)



let numbers = [12,54,54,12,45,21,54,54];

function duplicate (numbers){
    let newOne = [];
  for(let number of numbers){
   if(newOne.includes(number) === false){
   newOne.push(number)

   }
  }
  return newOne;

}
let result = duplicate(numbers);
console.log(result)

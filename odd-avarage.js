function oddNumber (numbers){
    let odds = [];
   for(const number of numbers){
 if(number % 2 === 1)
    odds.push(number)

   }
   
   let sum = 0;
   for(const number of odds){
    sum = sum + number;
   }
   const count = odds.length;

//   console.log(sum,count)
  const average = sum / count;
  console.log(average)
}

const numbers = [21,45,87,44,55,47,65,55,4,5,8,25,4,47];
const results = oddNumber(numbers);
console.log("This is your average number",results)





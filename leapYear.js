// this logic is simple logic
// we can not use 100% accurate of this logic

function leapYear (yearName){
    if(yearName % 4 === 0){
       return true;

    }
    else{
      return false;
    }

}

const results = leapYear(2021)

// console.log(results)


// we want to 100% true logic  , that is a many ways 

//  way 1 :if we can divisible this year on 100 is leap year,
//  way 2 : if we can not divisible this year on 100 is't leap year,



// function extraYear (year){
//     if(year % 100 !== 0 && year % 4 === 0){
//         return true;

//     }
//     else{
//         return false;
//     }

// }
// let results2 = extraYear(2080);
// console.log(results2)

/**
 * This is the right way to find out leap year 
 */


// function leap (leapYear){
//     if(leapYear % 100 !==0 && leapYear % 4 === 0){
//         return true

//     }
//     else if(leapYear % 100 === 0 && leapYear % 4 === 0){
//         return true

//     }
//     else{
//         return false
//     }

// }
// const now = leapYear(2000);
// console.log(now)

function leapYear(yearName){
    if(yearName % 100 !== 0  && yearName % 4 === 0){
        return true;
    }
    else if( yearName % 100 === 0 && yearName % 4 === 0 ){
        return true;

    }
    else{
        return false;
    }

}
const newYear = leapYear(2026);
console.log(newYear)
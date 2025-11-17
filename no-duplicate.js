/**
 * One array has many data,out work is that we can not use two name to other place in one code .
 * 
 * amra jodi akta array ba numbers ar vitore kono kicu k duplicate rakhte na cai tahole amader ki korte hobe amader k function caliye includes kore dekhte hobe je oita value ar vitore oi value ta 2 bar ace ki na 
 */


// let names = [ 'fahim', 'farhan', 'tanvir','fahim', 'farhan', 'tanvir', 'rafi' ,'yasfi', 'rafi', 'yasfi', 'rafi', 'rafi' ,'rafi']

// function noDuplicate (array){
//     let unique = [];
//   for(let item of array){
//     if(unique.includes(item) === false){
//         unique.push(item);

//     }

//   }

// // remember all time we can return after loop

// return unique

   

// }
// const output = noDuplicate(names);
// console.log(output)



// let numbers = [41,4,78,487,487,47,4,71,47,47,78,78,4];
// function numberRepeat (array){
//     let unique = [];
//     for(let item of array){
//     if(unique.includes(item) === false) {
//         unique.push(item);
//     }
//     }
//     return unique;
// }
// let mainResult = numberRepeat(numbers);
// console.log(mainResult)


// let numbers = [4,45,4,54,45,8,457,115,45,4,58,54]
// function noDuplicate (fahim){
//     let newFahim = [];
//     for( let item of fahim){
//         if(newFahim.includes(item) === false){

//             newFahim.push(item);


//         }

//     }
//     return newFahim;

// }
// let output = noDuplicate(numbers)
// console.log(output)




// let names = ['fahim','tanvir', 'fahim', 'farhan', 'tanvir', 'rafi', 'yasfi', 'yasfi', 'rafi'];
// function duplicate (nobra){

//     let newOne = [];
//    for(let item of nobra ){
//     if(newOne.includes(item) ===false){
//         newOne.push(item);

//     }
   
//    }
//    return newOne;
// }
// const output = duplicate(names);
// console.log(output)


let numbers = [1,2,3,4,5,6,7,8,9,1,2,3,4,5,6,7,8,9,10,63];
function myWork (numbers){
    let newOne= [];
    for(let item of numbers){
        if(newOne.includes(item) ===false){
            newOne.push(item)

        }

    }
    return newOne;
    

}
const lastOutput = myWork(numbers);
console.log(lastOutput)
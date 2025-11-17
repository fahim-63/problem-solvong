// let max = Math.min(1,5,45,78,4,1,45,100);
// console.log(max)


let names = "I am a programer form bangladesh";

function biggestWord (sentence){
    let word =sentence.split(' ');
    let big = "";

    for(let w of word){
        if(w.length >  big.length){
            big = w ;
        }
    }
    return big;
}
console.log(biggestWord(names))
// let a = 5;
// let b = 7;

// console.log(a,b)

// let temporary = a;
// a = b;
// b = temporary;
// console.log(a,b)


// this is first way to change each value of properties
let a = 'Mamma ami age tmi pore';
let b = 'tmi pore ami age';
console.log(a,b);
let temporary = a;
a = b;
b = temporary;
console.log(a,b)



// this is second way to change properties
let x = 5;
let y = 10;
console.log(x,y);
[x,y]=[y,x];
console.log(x,y)
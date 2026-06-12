console.log("Hello world");
// console.log(10+20);
// var a=10;
// var b=123.23;
// var c="nandini";
// var d=true;
// console.log(a);
// console.log(b);
// console.log(c);
// console.log(d);


var a = 10;
var b = "10";

if (a == b) {
    console.log("== -> this will check the values after type casting");
} else {
    console.log("not equal");
}

if (a === b) {
    console.log("=== -> this will check the variables and values");
} else {
    console.log("not equal");
}


console.log(2 * 3);
console.log(2 ** 3);


for (let index = 1; index <= 10; index++) {
    console.log(index);
}


var year = 2004;
if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)) {
    console.log("leap year");
}
else {
    console.log(" not leap year");
}


var e=4;
var b=false;
for(let i = 2; i<=Math.sqrt(e); i++) {
    if(e%i==0) {
        b=true;
        break;
    }    
}
if(b) {
    console.log("not prime");
} else {
    console.log("prime");
}
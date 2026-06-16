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


// var a = 10;
// var b = "10";

// if (a == b) {
//     console.log("== -> this will check the values after type casting");
// } else {
//     console.log("not equal");
// }

// if (a === b) {
//     console.log("=== -> this will check the variables and values");
// } else {
//     console.log("not equal");
// }


// console.log(2 * 3);
// console.log(2 ** 3);


// for (let index = 1; index <= 10; index++) {
//     console.log(index);
// }


// var year = 2004;
// if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)) {
//     console.log("leap year");
// }
// else {
//     console.log(" not leap year");
// }


// var e=4;
// var b=false;
// for(let i = 2; i<=Math.sqrt(e); i++) {
//     if(e%i==0) {
//         b=true;
//         break;
//     }    
// }
// if(b) {
//     console.log("not prime");
// } else {
//     console.log("prime");
// }




//Arrays
var arr=[10, 20, 30]
console.log(arr);

// arr.push("nandini")  // add at end

 // remove at end  arr.pop(20) -> if i pass para to pop(), it will remove last element only.
 //becoz it has no para
// arr.pop()  


// arr.shift()            //remove at first
// arr.unshift(1)        //add at  first

// console.log(arr);


// var data1 = [30, 40, 50]
// var data2 = [70, 23, 63]
// var newData = [100, ...data1, 200, ...data2]
// console.log(newData);


// for(var i = 0; i < newData.length; i++)
//     console.log(newData[i])




// //Object or JSON
// var myObj1 = {
//     id: 1,
//     name: "nandini",
//     age: 21
// }

// console.log(myObj1);
// console.log(myObj1.id);


// var myObj2 = [
//     {
//         id: 1,
//         name: "nandini",
//         age: 23,
//         techStack: ["java","cloud"]
//     },
//     {
//         id: 2,
//         name: "chaithanya",
//         age: 21,
//          techStack: ["cloud"]
//     }
// ]

// console.log(myObj2[0].name);



//Functions

// add(3, 5)

// function add(a, b) {
//     console.log(a + b)
// }

// add(3, 5)

// function add(a, b) {
//     console.log(a - b)
// }

// add(3, 5)


//function declaration

//without return type
// function add(a, b) {
//     console.log(a + b);
// }
// add(3,5);

//with return type
// function sub(a, b) {
//     console.log(a - b);
//     return -1;
// }
// console.log(sub(3, 5))


//function Expression
// const myFun = function(a, b) {         
//     console.log(a+b);
//     return -1;
// }

//Ananomous function
/* function(a, b) {
    console.log(a+b);
    return -1;
}
*/
// console.log(myFun(1,2))


// short form for function Expression also called as arrow function  
// const myFun1 = (a, b) => {
//     return a+b;
// }
// console.log(myFun1(10, 20));

// More short form for function Expression (Arrow function)
// const myFun2 = (a, b) => a+b;
// console.log(myFun2(30, 30));





//DOM

// Browser - BOM
//     Document - DOM
//         console 
//             log


 let heading = document.getElementsByTagName("h1")   // to get mul tag names

 heading[0].innerText = "bye bye"
 heading[1].innerHTML = "eee"
 heading[2].innerHTML = 'okok'
 
 // console.log(heading)
// console.log(heading[0].innerText);
 
let para = document.getElementById("para")  // to get single id
//para.innerText = "<b>adios</b>"  -> it won't change normal text to bold
para.innerHTML = "<h1>adios</h1>"


 let hi =  document.getElementsByClassName('hi')  // multiple had same class name will get and store in hi like arary
 hi[1].innerHTML = "boo"  // accessing each one like array with index


 //getting by id using  getElementById
const change = () => {
    let display = document.getElementById("display")
    display.innerHTML = "Byee"
    display.style.backgroundColor = "pink"
    display.style.color = "red"
}

 //getting by className
 const fun1 = () => {
    let func1 = document.querySelector(".A")
    func1.innerHTML = "Bathini"

 }

 
 //getting by id  querySelector
 const fun2 = () => {
    let func = document.querySelector("#B")
    func.innerHTML = "Nandhu"

 }

 const changeColor = () => {
    let colors = ["red", "green", "blue", "yellow", "pink", "orange", "purple"];
    let index = Math.floor(Math.random() * colors.length);
    document.getElementById("#name").style.backgroundColor = colors[index];
 }

 const changeColor = () => {
    let colors = ["red", "green", "blue", "yellow", "pink", "orange", "purple"];
    let index = Math.floor(Math.random() * colors.length);
    document.getElementById("#name").style.backgroundColor = colors[index];
 }
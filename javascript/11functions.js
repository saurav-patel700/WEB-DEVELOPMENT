// FUNCTIONS IN JS 
function hello(){
    console.log("hello");
}
// hello();
function printName(){
    console.log(" college");
    console.log(" college");
    for(let i=0;i<5;i++){
        console.log(i);
    }

}
// printName();
function isadult(age){
    if(age>=18) console.log("adult")
    else console.log("not adult")
}
// isadult(34);
// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
function rolldice(){
    let random=Math.floor(Math.random()*6)+1;
    console.log(random);
}
// rolldice();
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// ARGUMENTS
function printinfo(name,age){
    console.log(`${name}'s age is ${age}.` );
}
// printinfo("saurav",23)
function sum (a,b){
    return a+b
}
// console.log(sum(1,"s"));
// console.log(sum(sum(1,1),2));
let str=["hi","hello","bye"]

function concat(){
    let res=""
    for(let i=0;i<str.length;i++){
        res+=str[i]
    }
    return res
}
// console.log(concat(str));
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// scope 
function out(){
    function inn (){
        console.log(x);
        console.log(y);
    }//hoisting
    let x=5;
    let y=6;
    // inn();
}
// inn()
// out()
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// find output
let greet ="hello";
function changegreet(){
    let greet="namaste"
    console.log(greet);
    function innergreet(){
        // console.log(greet);
    }
}
// console.log(greet);
// changegreet()
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
let name = "saurav"
let adddd = function(a,b){
    return a+b
}
// console.log(adddd(1,2));
// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// HIGH ORDER FUNCTION 
// function multiplegreet(func,count){
//     for(let i=1;i<=count;i++){
//         func();
//     }
// }
// let gret=function(){
//     console.log("hello");
// }
// multiplegreet(gret,2) 

function oddeventest(request){
    if(request=="odd"){
        return function(n){
            console.log(!(n%2==0));
        }
    }
        else if(request=="even"){
            return function(n){
                console.log(n%2==0);
            }
        }
        else console.log("wrong request");
}
let odd = oddeventest("odd");
odd(5);  // true
odd(4);  // false

let even = oddeventest("even");
even(4);  // true
even(5);  // false
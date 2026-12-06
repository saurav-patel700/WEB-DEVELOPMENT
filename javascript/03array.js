// // ARRAY 
// let nums=[2,4,5,6,7]
// let names=["abc","xyz"]
// console.log(nums[0]);
// console.log(names[0]);
// console.log(nums.length);//
// console.log(names[0][1]);//b
// console.log(names[0].length);//3

// // ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// // arrays are mutable
// // names[5]="mno"
// // console.log(names.length);
// names.push("ooo")
// console.log(names);
// names.pop()
// console.log(names);
// names.unshift("aaa") //add to start
// console.log(names);
// names.shift("aaa") //dlt to start
// console.log(names);

// // +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// // indexof();
// let i=names.indexOf("xyz");
// console.log(i);
// // names.includes("xyx" ) give true or false

// // +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// // conctenation
// let arr3=names.concat(nums)
// console.log(arr3);
// console.log(arr3.reverse());

// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// slice 
// arr3.slice() copy of arr3
// arr3.slice(2) 2 to laast ele  
// arr3.slice(2,4) 
// arr3.slice(-2) length-2

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// SPLICE 
let a=["a","b","c","d","e"]
console.log(a.splice(4)); //e dlete
console.log(a.splice(0,1)); //a dlt
console.log(a);
console.log(a.splice(0,1,"f","m","z"));// add f m 1 fir dlt 
console.log(a.splice(1,0,"f","m","z"));// add f m 1 fir dlt shift
console.log(a);
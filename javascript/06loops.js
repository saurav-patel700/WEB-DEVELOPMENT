// let i=1;
// while(i<=5){
//     if(i==3){
//         break;
//     }
//     console.log(i);
//     i++;
// }

let heroes=[["ironman","spiderman","thor"],["superman","woder","flash"]];
// for(let i=0;i<hero.length;i++){
//     // console.log(`list ${i+1}`);
//     for(let j=0;j<hero[i].length;j++){
//         // console.log(hero[i][j]);
//     }
// }
// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// for of loop 
let fruits=["mango","apple","chicko"]
for(fruit of fruits){
    // console.log(fruit);
}

for(list of heroes){
    for(hero of list){
        // console.log(hero);
    }
}


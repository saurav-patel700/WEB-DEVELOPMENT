const favmovie = "avatar";

let guess = prompt("Guess movie");

while (guess.toLowerCase() != favmovie) {
    if(guess.toLowerCase()=="quit"){
        console.log("you quit");
        break;
    }
    guess = prompt("Try again");
}

if (guess.toLowerCase() == favmovie) {
    console.log("Congrats!!");
}
else {
    console.log("avatar is the movie name")
}
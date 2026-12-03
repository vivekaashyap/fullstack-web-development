const max = prompt("enter the max number");

const random = Math.floor(Math.random() * 10) + 1;

let guess = prompt("guess the number");

while (true) {
    if (guess == "true") {
        console.log("user quitting");
        break;
    }
    if (guess == random) {
        console.log("you are right! congrats!! random number was", random);
        break;
    } else if (guess < random) {
        guess = prompt("hint: your guess was too small. please try again");
    } else {
        guess = prompt("hint: your guess was too large. please try again");
    }
}
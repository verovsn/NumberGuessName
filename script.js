let NumberToGuess = Math.round(Math.random() * 100);
let tries = 0;


function GuessTheNumber() {
    tries = tries + 1;
    displaytries.innerHTML = 'Versuche: ' + tries;
    
    if (NumberToGuess == myNumber.value) {
        headline.innerHTML = 'Du hast Gewonnen!!! 🥳';
        let jsConfetti = new JSConfetti()
        jsConfetti.addConfetti()
    }

        if (NumberToGuess > myNumber.value) {
        headline.innerHTML = 'Die Zahl ist Größer!';
    }

        if (NumberToGuess < myNumber.value) {
        headline.innerHTML = 'Die Zahl ist Kleiner!';
    }

    myNumber.value = '';
}

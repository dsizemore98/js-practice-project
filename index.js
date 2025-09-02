const rs = require('readline-sync');

const hobbies = [];
let areYouSure = false;
let moreHobbies = 0;

function getHobbyCount() {
    moreHobbies = rs.questionInt('How many other hobbies do you have? ');
}

function addHobbies(numHobbies) {
    let counter = 0;
    while (counter < numHobbies) {
        const input = rs.question('Enter another hobby: ');
        hobbies.push(input);
        counter++;

        if (counter < numHobbies) {
            console.log(`-- Awesome! "${input}" is cool! What's the other one (${numHobbies - counter} left)?`);
        } else {
            console.log(`I wish I could do ${hobbies.join(', ')} ... but I'm not even real.`);
        }
    }
}

const userName = rs.question('What is your name? ');
const favHobby = rs.question(`${userName}, what is your favorite hobby? `);
hobbies.push(favHobby);

// Ask for other hobbies immediately
getHobbyCount();

if (moreHobbies > 0) {
    console.log('Cool, what are they?');
    addHobbies(moreHobbies);
} else {
    areYouSure = rs.keyInYN(`Are you sure ${hobbies[0]} is all you like to do? `);
    if (!areYouSure) {
        getHobbyCount();
        addHobbies(moreHobbies);
    } else {
        console.log(`${hobbies} is cool, good for you.`);
    }
}

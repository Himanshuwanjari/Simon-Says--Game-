let gameseq = [];
let userseq = [];

let colors = ["green", "red", "yellow", "blue"];

let start = false;

let score = document.querySelector('.score');
let currscore = document.querySelector('.currscore');

let highscore=0;

document.addEventListener('keydown', (event) => {
    // console.log('key pressed');
    if (!start) {
        start = true;
        score.innerHTML = highscore;

        let color = randomColor();
        console.log(colors[color]);
        blinkColor(color);
    }
}) 

let randomColor = function () {
    return Math.floor(Math.random() * 4);
}

let blinkColor = function (color) {
    let col = colors[color];
    
    let box = document.querySelector(`.${col}`);
    // console.dir(box);
    gameseq.push(col);
    box.classList.add("blink");

    setTimeout(() => {
        box.classList.remove("blink");
    }, 250)
}

let count = 0;
document.addEventListener('click', (event)=> {
    console.log(event.target.id);    
    console.log(gameseq);
    
    if (event.target.id != '' && gameseq.length != 0) {
        userseq.push(event.target.id);
    }
    console.log(userseq);

    if (gameseq[count] == userseq[count] && gameseq.length != 0) {
        console.log(count)
        let color = randomColor();
        console.log(colors[color]);
        blinkColor(color);
        count++;
        currscore.innerHTML = count;
        if (highscore < count) {
            highscore++;
            score.innerHTML = highscore;
        }
    }
    else {
        if (gameseq.length!=0) {
            let container = document.querySelector('.container');
            container.style.backgroundColor = "red";
            setTimeout(() => {
                container.style.backgroundColor = "rgb(17, 16, 16)";
                alert(`GAME OVER. \nYour Score is ${count}`);
                gameseq = [];
                userseq = [];
                if (highscore < count) {
                    highscore = count;
                }
                count = 0;
                currscore.innerHTML = count;
            }, 150)
            start = false;
            score.innerHTML = `${highscore}<br>Press any key to start the game.`;
        }
    }
})

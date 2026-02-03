// element
const resultElement = document.querySelector('.info-hasil');
const compImage = document.querySelector('.img-komputer');
const textPlayerScore = document.querySelector('.score-player');
const textCompScore = document.querySelector('.score-komputer');
const playerChoise = document.querySelectorAll('.pilihan');

// initial score
let initPlayerScore = 0;
let initCompScore = 0;

// computer choise
function getCompChoise() {
    const comp = Math.random();
    if(comp < .34) return 'gajah';
    if(comp >= .34 && comp < .67) return 'orang';
    return 'semut';
}

// result
function getResult(player, comp) {
   if(player == comp) return 'SERI';
   
   if(player == 'gajah' && comp == 'orang' ||
        (player == 'orang' && comp == 'semut') ||
        (player == 'semut' && comp == 'gajah')) {
            initPlayerScore++;
            return 'MENANG';
        }
    
    initCompScore++;
    return 'KALAH';
}

// event
playerChoise.forEach((playerchoise) => {
    playerchoise.addEventListener('click', () => {
        const comp = getCompChoise();
        const player = playerchoise.classList[1];
        const result = getResult(player, comp);

        // update ui computer choise
        let emojiElement = '';
        if(comp == 'gajah') emojiElement = '🐘';
        else if(comp == 'orang') emojiElement = '👤';
        else emojiElement = '🐜';

        compImage.textContent = emojiElement;

        // update ui for win or lose
        resultElement.textContent = result;

        // update element score
        textPlayerScore.textContent = initPlayerScore;
        textCompScore.textContent = initCompScore;
    })
})
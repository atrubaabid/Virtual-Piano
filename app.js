let one = document.getElementsByClassName('one');
let two = document.getElementsByClassName('two');
const audio_one = new Audio('sound1.mp3');
const audio_two = new Audio('sound2.mp3');
let td = document.querySelectorAll('td');

for (let i = 0; i < one.length; i++) {
    one[i].addEventListener('click', () => {
        audio_one.currentTime = 0;
        audio_one.play();
    })
}

for (let i = 0; i < two.length; i++) {
    two[i].addEventListener('click', () => {
        audio_two.currentTime = 0;
        audio_two.play();
    })
}

const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const mainPage = document.getElementById('mainPage');
const videoContainer = document.getElementById('video-container');
const myVideo = document.getElementById('myVideo');

let fontSize = 1.2;
let padding = 15;

noBtn.addEventListener('click', () => {
    // Make Yes button bigger
    fontSize += 0.5;
    padding += 5;
    yesBtn.style.fontSize = fontSize + 'rem';
    yesBtn.style.padding = padding + 'px ' + (padding * 2) + 'px';

    // Change No button text
    const phrases = ["Are you sure?", "Really?", "Think again!", "Last chance!", "Please?"];
    noBtn.innerText = phrases[Math.floor(Math.random() * phrases.length)];
});

yesBtn.addEventListener('click', () => {
    mainPage.style.display = 'none';
    videoContainer.style.display = 'flex';
    myVideo.play();
});
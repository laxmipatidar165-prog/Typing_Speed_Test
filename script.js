const textBox = document.querySelector('.text-box');
const input = document.querySelector('.typing-input');
const timerEl = document.querySelector('.timer');
const modeButtons = document.querySelectorAll('.mode');
const wpmEl = document.querySelector('#wpm');
const accuracyEl = document.querySelector('#accuracy');
let totalTyped = 0;
let correctTyped = 0;
let previousLength = 0;
const words = [
  'time', 'people', 'water', 'light', 'world', 'house', 'night', 'music',
  'green', 'river', 'dream', 'stone', 'cloud', 'brave', 'quick', 'happy',
  'train', 'smile', 'books', 'ocean', 'paper', 'chair', 'story', 'plant',
  'bridge', 'garden', 'winter', 'window', 'planet', 'silver', 'market',
  'coffee', 'forest', 'travel', 'simple', 'bright', 'thunder', 'journey',
  'machine', 'picture'
];

let passage = '';
function generatePassage(count = 50){
    const picked = [];
    for(let i = 0 ;i<count;i++){
        picked.push(words[Math.floor(Math.random()*words.length)]);
    }
    return picked.join(' ');
}
let selectedTime = 30;
let timeLeft = selectedTime;
let timerId = null;
let testStarted = false;
function renderPassage(){
    textBox.innerHTML = '';
    passage.split('').forEach((char)=> {
        const span = document.createElement('span');
        span.textContent = char;
        textBox.appendChild(span);

    });
    updateHighlight();
}
function updateHighlight(){
    const spans = textBox.querySelectorAll('span');
    const typed = input.value;
    spans.forEach((span,i)=>{
        span.className = '';
        if(i<typed.length){
            span.className = typed[i]===passage[i]?'correct':'incorrect';
        }else if(i===typed.length){
            span.className = 'current';
        }

    });
}
function startTimer(){
    testStarted = true;
    timerId = setInterval(()=>{
        
        timeLeft--;
        timerEl.textContent = timeLeft;
        if(timeLeft<=0){
            endTest();
        }
    },1000);
 }
 function endTest() {
    clearInterval(timerId);
    timerId = null;
    input.disabled = true;
    showResults();
 }
function showResults() {
    const secondsUsed = Math.max(selectedTime-timeLeft,1);
    const minutes = secondsUsed/60;
    let correctChars = 0;
    for(let i =0;i<input.value.length;i++){
        if(input.value[i]===passage[i]) correctChars++;
    };
    const wpm = Math.round((correctChars/5)/minutes); //it is assumed that each word has 5 characters 
    const accuracy = totalTyped>0?Math.round((correctTyped/totalTyped)*100):0;
    wpmEl.textContent = wpm;
    accuracyEl.textContent =accuracy + '%';
}
document.addEventListener('keydown',(e)=>{
    if(e.key ==='Tab'){
        e.preventDefault();
        resetTest();
    }
})
 function resetTest() {
    clearInterval(timerId);
    totalTyped = 0;
    correctTyped = 0;
    previousLength = 0;
    wpmEl.textContent = 0;
    accuracyEl.textContent = '0%';
    timerId = null;
    testStarted = false;
    timeLeft = selectedTime;
    timerEl.textContent = timeLeft;
    input.value = '';
    input.disabled = false;
    passage = generatePassage();
    renderPassage();
    input.focus();
 }
input.addEventListener('input',()=>{
    if(!testStarted){
        startTimer();
    }
    if(input.value.length>passage.length){
        input.value = input.value.slice(0,passage.length);
    }
     if (input.value.length > previousLength) {
    const i = input.value.length - 1;
    totalTyped++;
    if (input.value[i] === passage[i]) correctTyped++;
     }
    previousLength = input.value.length;
    updateHighlight();
    if (input.value.length === passage.length) {
     endTest();
      }
});

modeButtons.forEach((button)=> {
    button.addEventListener('click',()=>{
    modeButtons.forEach((b)=> b.classList.remove('active'));
    button.classList.add('active');
    selectedTime = Number(button.textContent);
    resetTest();
    });
});
resetTest();
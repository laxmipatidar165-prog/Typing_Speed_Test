const textBox = document.querySelector('.text-box');
const input = document.querySelector('.typing-input');
const timerEl = document.querySelector('.timer');
const modeButtons = document.querySelectorAll('.mode');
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
 }
 function resetTest() {
    clearInterval(timerId);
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
    updateHighlight();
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
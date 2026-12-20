const textBox = document.querySelector('.text-box');
const input = document.querySelector('.typing-input');
const timerEl = document.querySelector('.timer');
const modeButtons = document.querySelectorAll('.mode');
const wpmEl = document.querySelector('#wpm');
const accuracyEl = document.querySelector('#accuracy');
const mistakesEl = document.querySelector('#mistakes');
const historyList = document.querySelector('#history-list');
const bestEl = document.querySelector('#best');
const clearBtn = document.querySelector('#clear-history');

let mistakes = {};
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
    if(totalTyped>0){
        saveResult({
            wpm:wpm,
            accuracy:accuracy,
            mode:selectedTime,
            date: new Date().toLocaleDateString()
        });
        renderHistory();
    }
    showMistakes();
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
    mistakes = {};
    mistakesEl.textContent = 'none';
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
 function showMistakes() {
    const top = Object.entries(mistakes).sort((a,b)=> b[1]-a[1]).slice(0,5);
    if(top.length ===0){
        mistakesEl.textContent = 'None,perfect!!';
        return ;
    }
    mistakesEl.textContent = top.map(([key,count])=> (key === ' '?'space':key)+'('+count+')').join(', ');
 }
input.addEventListener('input',()=>{
    if(!testStarted){
        startTimer();
    }
    if(input.value.length>passage.length){
        input.value = input.value.slice(0,passage.length);
    }
    const i = input.value.length - 1;
     if (input.value.length > previousLength) {
    totalTyped++;
    if (input.value[i] === passage[i]){
         correctTyped++;
     }else{
        const expected = passage[i];
        mistakes[expected]  = (mistakes[expected]||0)+1;
     }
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
function loadHistory() {
    try {
        return JSON.parse(localStorage.getItem('typingHistory'))||[];
    } catch {
        return [];
    }
}
function saveResult(result) {
    const history = loadHistory();
    history.unshift(result);
    localStorage.setItem('typingHistory',JSON.stringify(history.slice(0,20)));
}
function renderHistory() {
    const history = loadHistory();
    historyList.innerHTML = '';
    if(history.length ===0) {
        bestEl.textContent = '-';
        const li = document.createElement('li');
        li.textContent = 'No tests yet. Finish one to see it here!';
        historyList.appendChild(li);
        return;
    }
    bestEl.textContent = Math.max(...history.map((r)=> r.wpm));
    history.slice(0,5).forEach((r)=>{
        const li = document.createElement('li');
        li.textContent = r.date + ' | '+ r.mode + 's | ' +r.wpm+ ' WPM | '+ r.accuracy+'%';
        historyList.appendChild(li);
    });
}
clearBtn.addEventListener('click',()=>{
    localStorage.removeItem('typingHistory');
    renderHistory();
});


resetTest();
renderHistory();


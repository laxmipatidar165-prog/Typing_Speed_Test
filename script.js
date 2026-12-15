const textBox = document.querySelector('.text-box');
const input = document.querySelector('.typing-input');
const passage = 'the quick brown fox jumps over the lazy dog';
function renderPassage(){
    textBox.innerHTML = ' ';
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
input.addEventListener('input',()=>{
    if(input.value.length>passage.length){
        input.value = input.value.slice(0,passage.length);
    }
    updateHighlight();
});
renderPassage();

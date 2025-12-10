const display=document.getElementById('display');

function appendValue(val){
    display.value+=val
}
function clearDisplay(){
    display.value=""
}
function delChar(){
    display.value=display.value.slice(0,-1)
}

function calculate(){
    display.value=eval(display.value)
}

var screen = document.getElementById("screen");

function btnClick(value){
    screen.value += value;

}

function clearScreen(){
    screen.value="";
}

function result(){
    var f_reslut = eval(screen.value)
    screen.value =f_reslut;
}
var input = document.getElementById("input")




function clickbtn(e){
    input.value+= e
}
function eql(){
    input.value=eval(input.value)
}
function clr(){
    input.value = ""
}
function clr2(){
    input.value=input.value.slice(0,input.value.length-1)
}
function per() {
  input.value = input.value + "%";
  var expression = input.value;
  var mainResult = "";

  if (expression.endsWith("%")) {
    let num = parseFloat(expression);
    // console.log(num);
    mainResult = num / 100;  
  }
  if (expression.includes("+") && expression.includes("%")) {
    let [a, b] = expression.split("+");
    b = parseFloat(b) / 100;
    mainResult = parseFloat(a) + parseFloat(a) * b;
  }
  if (expression.includes("-") && expression.includes("%")) {
    let [a, b] = expression.split("-");
    b = parseFloat(b) / 100;
    mainResult = parseFloat(a) - parseFloat(a) * b;
  }
  console.log(mainResult);
  input.value = mainResult;
}

function Square() {
  input.value = input.value * input.value;
}
function CubeData() {
  input.value = input.value * input.value * input.value;
}
function Sqrtfunc() {
  input.value = Math.sqrt(input.value);
}
function Cbrtfunc() {
  input.value = Math.cbrt(input.value);
}
function Pie() {
  result.value += "3.14";
}  




// Keyboard support
document.addEventListener("keydown", function(event) {
    const key = event.key; // Pressed key
    const operators = ["+", "-", "*", "/"];

    // Numbers 0-9 aur dot
    if ((key >= "0" && key <= "9") || key === ".") {
        input.value += key;
    }
    // Operators
    else if (operators.includes(key)) {
        // Duplicate operator na ho
        let lastChar = input.value.slice(-1);
        if (!operators.includes(lastChar)) {
            input.value += key;
        }
    }
    // Enter → Equal
    else if (key === "Enter") {
        try {
            input.value = eval(input.value);
        } catch {
            input.value = "Error";
        }
    }
    // Backspace → Delete last char
    else if (key === "Backspace") {
        input.value = input.value.slice(0, -1);
    }
    // Escape → Clear all
    else if (key === "Escape") {
        input.value = "";
    }
    // % key
    else if (key === "%") {
        per(); // aapka existing per() function call
    }
});

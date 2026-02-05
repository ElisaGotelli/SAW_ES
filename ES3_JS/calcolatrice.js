let a,b, res; 

function controlloNaN(num1, num2) {
    if (isNaN(num1) || isNaN(num2)) { 
        document.getElementById("result").value = "ERRORE. Hai inserito un valore incorretto"; 
        return false;
    }
    return true;
}

let sum = document.getElementById("sum");
sum.addEventListener("click", () => {
    a = parseFloat(document.getElementById("firstV").value);
    b = parseFloat(document.getElementById("secondV").value);
    if (controlloNaN(a, b)) {
        res = a + b;
        document.getElementById("result").value = res;
    }
});

let sub = document.getElementById("sub");
sub.addEventListener("click", () => {
    a = parseFloat(document.getElementById("firstV").value);
    b = parseFloat(document.getElementById("secondV").value);  

    if (controlloNaN(a, b)) {
        res = a-b;
        document.getElementById("result").value = res;
    }
});

let mult = document.getElementById("mult");
mult.addEventListener("click", () => {
    a = parseFloat(document.getElementById("firstV").value);
    b = parseFloat(document.getElementById("secondV").value);  

    if (controlloNaN(a, b)) {
        res = a*b;
        document.getElementById("result").value = res;
    }
});

let divi = document.getElementById("divi");
divi.addEventListener("click", () => {
    a = parseFloat(document.getElementById("firstV").value);
    b = parseFloat(document.getElementById("secondV").value);  

    if(b==0){
        document.getElementById("result").value = "ERRORE: divisione per zero";
        return;
    }

    if (controlloNaN(a, b)) {
        res = a/b;
        document.getElementById("result").value = res;
    }
});
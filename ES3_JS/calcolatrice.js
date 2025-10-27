//input 
let a = parseInt(prompt("Indica il primo numero")); //input 1 è una stringa quindi bisogna trasformarlo in numero
let b = parseInt(prompt("Indica il secondo numero")); //input 2 è una stringa quindi bisogna trasformarlo in numero

prompt("il risultato è: ", a+b); //output 

let myarray = [0,0,0]; 
//myarray[3] = 12; 

//stampa su pagina non come pop-up
/*
for (let i = 0; i < myarray.length; i++) {
    document.write("elemento " + i + ": " + myarray[i] + "<br>");
}
    */

//stampa come pop-up: 
for (let i = 0; i < myarray.length; i++) { //con <= continua all'infinito
    myarray[i] = i*10; 
    alert("elemento " + i + ": " + myarray[i]);
}


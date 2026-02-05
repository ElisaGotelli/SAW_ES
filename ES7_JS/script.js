let elem = document.getElementById("add");
let con = document.getElementById("cont"); 

elem.addEventListener("click", () => { 
    try {
        let imm = new URL(window.prompt("Inserire l'url della nuova immagine:", "https://")); 
    if(!imm || imm==""){
        return;
    }

    let new_imm = document.createElement("img"); 
    new_imm.src = imm; 
    con.appendChild(new_imm); 

    } catch (err) {
        return false; // Se va in errore, non è valido.
    }

});
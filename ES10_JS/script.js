const alphabet = "AAAAAAAAAAEEEEEEEEEEIIIIIIIIIOOOOOOOOOUUUUUBBCCDDFFFGGGHLLLLMMMMNNNNPPPPQRRRRRSSSSSSTTTTTTVVZ";

function initGame() {
    // Recuperiamo gli elementi dentro la funzione per sicurezza
    const source = document.getElementById("source-zone"); 
    const dest = document.getElementById("target-zone"); 

    if (!source || !dest) return;

    source.innerHTML = 
    dest.innerHTML = '';
    
    for (let i = 0; i < 10; i++) {
        let randomChar = alphabet[Math.floor(Math.random() * alphabet.length)];
        createLetter(randomChar, source);
    }
}

function createLetter(char, parent){
    const newLet = document.createElement('div'); 
    newLet.className = "letter"; 
    newLet.innerText = char; 
    newLet.draggable = true; 

    newLet.id = "letter-" + Math.random().toString(36).substr(2, 9);

    newLet.ondragstart = (event) => {
        event.dataTransfer.setData("text", event.target.id); 
    };

    parent.appendChild(newLet); 
}

function allowDrop(event) {
    event.preventDefault(); 
}

function drop(event) {
    event.preventDefault(); 
    
    const data = event.dataTransfer.getData("text"); 
    const draggedElement = document.getElementById(data);

    let t = event.target;

    // Se l'utente rilascia sopra una lettera, risaliamo alla zona di drop
    if (!t.classList.contains('drop-zone')) {
        t = t.closest('.drop-zone');
    }

    if (t && draggedElement) {
        t.appendChild(draggedElement);
    }
}

// Inizializzazione
window.onload = initGame;
let agg = document.getElementById("btnAggiorna");
let svt = document.getElementById("btnSvuota");
let eli = document.getElementById("btnElimina");
const form = document.getElementById("modulo");

const mappaCelle = {
        "lunedi": "lun", "martedi": "mar", "mercoledi": "mer",
        "giovedi": "gio", "venerdi": "ven", "sabato": "sab", "domenica": "dom"
    };

agg.addEventListener("click", ()=> {
   const giorniSelezionati = document.querySelectorAll('input[name="giorno"]:checked');
   const oraIn = document.getElementById("oraInizio").value; 
   const oraF = document.getElementById("oraFine").value; 
   const impegno = document.getElementById("testoImpegno").value; 

    if(giorniSelezionati.length > 0 && impegno && impegno.trim()!== "" && oraIn !== "" && oraF !==""){
        
        if(oraIn>oraF){
            alert("Errore nelle date. Inseriscile correttamente"); 
            return;
        }
        
        const datoScri = `${oraIn} - ${oraF} : ${impegno}`; 

        giorniSelezionati.forEach((checkbox) => {
            let impegnoPrecedente = localStorage.getItem(checkbox.value);

            let datoFinale;
            if (impegnoPrecedente) {
                datoFinale = impegnoPrecedente + "<br>" + datoScri;
            } else {
                datoFinale = datoScri;
            }

            localStorage.setItem(checkbox.value, datoFinale);
        });

        aggiornaTabella(); 
        form.reset(); 
        alert("Salvataggio impegno completato correttamente!"); 
    }
    else{
        alert("Attenzione! Devi completare obbligatoriamente tutti i campi!"); 
    }
});

svt.addEventListener("click", ()=>{
    form.reset(); 
}); 

eli.addEventListener("click", () =>{
    const giorniDaEliminare = document.querySelectorAll('input[name="giorno"]:checked');
        
    if (giorniDaEliminare.length > 0) {
        giorniDaEliminare.forEach((checkbox) => {
            // removeItem: rimuove una specifica chiave dalla memoria
            localStorage.removeItem(checkbox.value);
        });
        aggiornaTabella();
        form.reset();
    } else {
        alert("Seleziona i giorni di cui vuoi eliminare l'impegno.");
    }
});

function aggiornaTabella(){
    Object.keys(mappaCelle).forEach((giorno) =>{
        const cella = document.getElementById(mappaCelle[giorno]); 
        const dato = localStorage.getItem(giorno); 

        if(dato){
            cella.innerHTML = dato;
            cella.classList.remove("no-impegni");
        }
        else {
            cella.innerHTML = "Nessun Impegno";
            cella.classList.add("no-impegni");
        }
    });
}

aggiornaTabella(); 


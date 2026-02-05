// Usiamo DOMContentLoaded per essere sicuri che l'HTML sia pronto
document.addEventListener("DOMContentLoaded", () => {
    
    const puls = document.getElementById("btnLocate"); 
    const display = document.getElementById("displayArea"); // Definiamo display qui per tutti

    function success(pos){
        let lat = pos.coords.latitude; 
        let long = pos.coords.longitude; 

        display.classList.add("status-success");  
        display.innerHTML = `
            <strong>✅ Location found</strong> <br>
            <p> Latitude: ${lat.toFixed(6)} <br>
            Longitude: ${long.toFixed(6)} </p>
        `;
    }

    function error(err){
        // Ora 'display' è accessibile anche qui
        display.classList.remove("status-success");
        display.innerHTML = `Errore: ${err.message}`;
    }

    puls.addEventListener("click", () => {
        if (navigator.geolocation) {
            display.innerHTML = "Ricerca in corso...";
            // Passiamo sia la funzione success che la funzione error
            navigator.geolocation.getCurrentPosition(success, error);
        } else {
            alert("La geolocalizzazione non è supportata dal tuo browser."); 
        }
    });
});
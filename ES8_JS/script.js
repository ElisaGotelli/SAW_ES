const datiGioco = {
    "game": "Memory",
    "leaderboard": [
        {
            "name": "Carla Gómez",
            "nickname": "PuzzleQueen",
            "email": "carla.gomez@example.com",
            "country": "Spain",
            "date_of_registration": "2025-03-15",
            "player_level": "Expert",
            "score": 10120
        },
        {
            "name": "Brandon Lee",
            "nickname": "FlashMemory",
            "email": "brandon.lee@example.com",
            "country": "Canada",
            "date_of_registration": "2025-02-03",
            "player_level": "Advanced",
            "score": 9320
        },
        {
            "name": "Alice Johnson",
            "nickname": "MindMaster",
            "email": "alice.johnson@example.com",
            "country": "United States",
            "date_of_registration": "2025-01-12",
            "player_level": "Intermediate",
            "score": 8750
        }
    ]
};

// CORREZIONE: Selezioniamo il TBODY ("dati-tab"), non tutta la tabella ("tab")
const corpoTabella = document.getElementById("dati-tab"); 

const gamers = datiGioco.leaderboard; 
gamers.sort((a, b) => b.score - a.score);

gamers.forEach((gamer, index)=> {
    let row = document.createElement("tr"); 
    row.innerHTML = `
    <td>${index+1}</td>
    <td><b>${gamer.nickname}</b></td>
    <td>${gamer.name}</td>
    <td>${gamer.country}</td>
    <td>${gamer.player_level}</td>
    <td>${gamer.score}</td>
    <td>${gamer.date_of_registration}</td>
    `;
    
    // Appendiamo la riga al corpo della tabella
    corpoTabella.appendChild(row);
});
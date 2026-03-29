const form = document.getElementById('noteForm');
const resultatTable = document.getElementById('resultatTable');

form.addEventListener('submit', function(event) {
    event.preventDefault();
    // Récupérer les valeurs du formulaire a partir de leurs IDs
    const matiere = document.getElementById('matiere').value;
    const devoir = parseFloat(document.getElementById('devoir').value);
    const examen = parseFloat(document.getElementById('examen').value);

    // Calculer la moyenne
    const moyenne = (devoir * 0.4) + (examen * 0.6);
//determiner  le mention
    function getAppreciation(moyenne) {
        if (moyenne >= 16) {
            return 'Excellent';
        } else if (moyenne >= 14) {
            return 'Très Bien';
        } else if (moyenne >= 12) {
            return 'Bien';
        } else if (moyenne >= 10) {
            return 'Passable';
        } else {
            return 'Insuffisant';
        }
    }


    //ajouter une nouvelle ligne au  tableau avec les résultats
    const newRow = resultatTable.insertRow();
    newRow.insertCell(0).textContent = matiere;
    newRow.insertCell(1).textContent = devoir;
    newRow.insertCell(2).textContent = examen;
    newRow.insertCell(3).textContent = moyenne.toFixed(2);
    newRow.insertCell(4).textContent = getAppreciation(moyenne);
tableBody.appendChild(newRow);


//reset  le formulaire pour la prochaine saisie
form.reset();

});
const myTable = document.getElementById("myTable");
const myList = document.getElementById("myList");
const myForm = document.getElementById("form");
const myName = document.getElementById("name");
const myNumber = document.getElementById("note");

let myStudents = [];
const note = 12;

myForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const newStudent = {
        fullname: myName.value,
        grade: Number(myNumber.value)
    };

    myStudents.push(newStudent);

    genererTableau(myStudents);
    genererListe(myStudents);

    myForm.reset();
})

function genererTableau(_data) {
    myTable.innerHTML = "";

    myStudents = _data;

    myStudents.sort((a, b) => {
        return b.grade - a.grade;
    })

    const headers = ["Nom", "Prénom", "Note", "Obtenu"];
    const thead = myTable.createTHead();
    const titleRow = thead.insertRow();

    headers.forEach(header => {
        const cellh = document.createElement("th");
        cellh.textContent = header;

        titleRow.appendChild(cellh);
    });

    const tbody = myTable.createTBody();

    for (let i = 0; i < myStudents.length; i++) {
        const student = myStudents[i];

        let noms = student.fullname.split(" ");
        let nom = noms[0];
        let prenom = noms[1];
        let valid = (student.grade >= note) ? "Oui" : "Non";

        const ligne = document.createElement("tr");

        const donnees = [nom, prenom, student.grade, valid];

        for (let j = 0; j < donnees.length; j++) {
            const cell = document.createElement("td");
            cell.textContent = donnees[j];
            ligne.appendChild(cell);
        }

        tbody.appendChild(ligne);
    }
}

function genererListe(_data) {
    myList.innerHTML = "";
    
    myStudents = _data;

    const nbEtudiants = myStudents.length;

    const moyenne = myStudents.reduce((total, student) => {
        return total + student.grade;
    }, 0) / nbEtudiants;

    const audessusMoyenne = myStudents.filter(student => {
        return student.grade > moyenne;
    }).length;

    const informations = [
        `Nombre d'étudiants : ${nbEtudiants}`,
        `Moyenne de la classe : ${moyenne.toFixed(2)}`,
        `Nombre d'étudiants au dessus de la moyenne : ${audessusMoyenne}`,
        `Note éliminatoire : ${note}`
    ];

    informations.forEach(info => {
        const li = document.createElement("li");
        li.textContent = info;
        myList.appendChild(li);
    });
}

fetch("./assets/js/eval.json")
.then(response => response.json())
.then(data => {
    genererTableau(data);
    genererListe(data);
})
.catch(error => alert("Erreur : " + error.message));
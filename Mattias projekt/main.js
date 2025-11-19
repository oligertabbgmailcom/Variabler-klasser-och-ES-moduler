import { Person } from "./Person.js";

const persons = [
  new Person(
    "Mattias",
    "Ingvaldsson",
    25,
    true,
    ["styrketräning", "programmering", "musik"],
    { role: "student" }
  ),
  new Person("Lisa", "Gustavsson", 19, true, ["löpträning", "film", "musik"], {
    role: "student",
  }),
  new Person(
    "Staffan",
    "Andersson",
    47,
    true,
    ["promenader", "fika", "sport"],
    { role: "lärare" }
  ),
  new Person("Bert", "Bertilsson", 35, false, ["programmering"], {
    role: "lärare",
  }),
  new Person("Anna", "Lind", 22, true, ["musik", "designa hemsidor", "film"], {
    role: "designer",
  }),
];

persons.forEach((p) => console.log(p.getInfo())); // Skriver ut informationen i konsolen
const activeAdults = persons.filter((p) => p.isActive && p.isAdult()); // Filtrerar ut personen som är myndiga och aktiva
const activeAdultOutput = document.getElementById("activeAdults"); // Hämtar element i DOM

const output = document.getElementById("output"); // Hämtar element i DOM där vi skriver ut fullständiga namn för personerna
output.textContent = persons.map((p) => p.getFullName()).join("\n"); // skapar en lista med ala personer och skriver ut det i <pre id="output">, sen slår ihop  namnen till en sträng och med radbrytning.
activeAdultOutput.textContent = activeAdults // Skapa en lista med alla aktiva och myndiga personers fullständiga namn och skriv ut den i <pre id="activeAdults">, sen slår ihop  namnen till en sträng och med radbrytning.
  .map((p) => p.getFullName())
  .join("\n");

function showPersonsByRole(role) {
  // skapar en function som filtrerar ut personer efter roll och skriver ut det i DOM
  const filtered = persons.filter((p) => p.meta.role === role);

  const roleOutput = document.getElementById("roleOutput"); // Hämta elementet i DOM där vi vill visa filtrerade personer
  roleOutput.textContent = filtered // skriver ut de filtrerade personernas fullständiga namn, rad för rad, och slår ihop till en sträng med radbrytning.
    .map((p) => p.getFullName())
    .join("\n");
}

showPersonsByRole("student"); // Anropa funktionen för att visa alla personer med rollen "student"

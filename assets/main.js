console.log("file js caricato");

const ingredienti = ["Latte", "Pane", "Uova", "Riso", "Pasta"];
const quantita = [12, 0, 3, 25, 4];

console.log(ingredienti);
console.log(quantita);

for (let i = 0; i < ingredienti.length; i++) {
    const qta = quantita[i];
    if (qta === 0) {
        console.log(ingredienti[i], "Esaurito");

    } else if (qta < 5) {
        console.log(ingredienti[i], "Scorte basse");
    }
}

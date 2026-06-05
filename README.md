# Esercizio
Dato l'array dei nomi `["Latte", "Pane", "Uova", "Riso", "Pasta"]` e quello delle quantità `[12, 0, 3, 25, 4]`, scorri gli array e stampa un avviso di "ESURITO" se la quantità è 0 o "Scorte basse" se è minore di 5.

## Ragionamento
- Dichiaro l'array dei nomi 
- Dichiaro l'array delle quantità
- PER ogni quantità 
   - SE la qauntità è uguale a 0 
      - stampa "ESAURITO" 
   - ALTRIMENTI SE la qauntità è minore di 5
      - stampa  " Scorte basse"  



## Codifica

 ```js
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

 ```
let totaleGatti = 44;
let gattiPerFila = 6;

let numeroFile = Math.floor(totaleGatti / gattiPerFila);
console.log(`numeroFile: ${numeroFile}`);

let gattiFuori = totaleGatti % gattiPerFila;
console.log(`gattiFuori: ${gattiFuori}`);

let gattiMancanti = gattiPerFila - gattiFuori;
console.log(`gattiMancanti: ${gattiMancanti}`);

console.log(`Ci sono ${numeroFile} file di gatti e ne mancano ${gattiMancanti} per completare l'ultima fila con un avanzo di ${gattiFuori} gatti.`);
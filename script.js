/*  function inverterString(texto) {
    return texto.split('').reverse().join('');
  }
  let suaString = prompt("digite uma palavra");
  if (inverterString(suaString) === suaString) {
    console.log("wow é um palíndromo");
  }
  let vogais = suaString.match(/[aeiou]/gi);
  console.log(vogais ? vogais.length : 0, 'vogais');
  console.log(inverterString(suaString)); 
  console.log(suaString.length,'caracteres');
*/

/*var n = 101
var resultado = "";
do {
  n -= 1;
  resultado += n + " ";
} while (n > 1);
console.log(resultado)
*/
/*
var n = 0
var resultado = "";
do {
  n += 1;
  resultado += n + " ";
} while (n < 100);
console.log(resultado)
*/
/*
var n = 0
var resultado = "";
do {
  n += 2;
  resultado += n + " ";
} while (n < 50);
console.log(resultado)
*/
/*
var n = 0
var resultado = "";
do {
  n += 2;
  resultado += n + " ";
} while (n < 100);
console.log(resultado)
*/
var n = prompt("digite um numero");
var resultado = "";
do {
  n + n;
  resultado += n + " ";
} while (n = n*10);
console.log(resultado)
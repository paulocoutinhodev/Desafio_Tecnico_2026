let key = 0;
let x;

while (key == 0) {
  let num = prompt(
    "Digite um número inteiro e positivo para calcularmos o seu fatorial.",
  ); //crie uma variavel para receber o número
  let fat; //criar uma variável fat
  let a; //criar uma variavel para recer o valor que será calculado
  num = Number(num); //conversão string em um number

  while (Number.isInteger(num) == false || num < 0) {
    // filtro

    num = Number(
      prompt(`Valor digitado inválido, digite um número inteiro e positivo.`),
    );
  }

  a = num;
  fat = num;
  if (fat != 0) {
    while (a != 1) {
      fat = fat * (a - 1);
      a--;
    }
  } else {
    fat = 1;
  }
  alert(` O fatorial de ${num} é igual a ${fat}.`);

  x = prompt(
    " Você gostaria de calcular outro fatorial?, se sim digite 's' senão digite 'n' ",
  ).toLowerCase();
  if (x == "n") {
    key = 1;
  } else {
    key = 0;
  }
}

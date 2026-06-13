//criando uma constante a
const a = prompt("Digite o coeficiente A da equação do segundo grau:");
//criando uma constante b
const b = prompt("Digite o coeficiente B da equação do segundo grau:");
//criando uma constante c
const c = prompt("Digite o coeficiente C da equação do segundo grau::");

//criando um delta
const dt = b ** 2 - 4 * a * c;

// Se o delta for nulo, então o programa irá calcular os raizes idênticas
if (dt == 0) {
  console.log(`Há duas raizes idênticas:
           x1=x2=${-b / (2 * a)}`);
}
// Se o delta for postitivo, então temos duas raizes reais
else if (dt > 0) {
  console.log(`Há duas raizes diferentes:
           x1=${((-b + dt ** (1 / 2)) / (2 * a)).toFixed(2)} e x2=${((-b - dt ** (1 / 2)) / (2 * a)).toFixed(2)} `);
}

// Se o delta for negativo, então não há raiz
else {
  console.log("A raiz não existe");
}

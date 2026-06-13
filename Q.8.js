let consumo = [3.57, 2.13, 3.44, 4.0, 0.77, 1.23, 0.09, 5.11];

function analisarConsumo(array_consumo) {
  let classifica = [];
  let tam = array_consumo.length;

  let limite = Number(prompt("Qual o limite de KWH?"));

  for (let i = 0; i < tam; i++) {
    if (array_consumo[i] < limite) {
      classifica.push("Econômico");
    } else if (array_consumo[i] == limite) {
      classifica.push("No Limite");
    } else {
      classifica.push("Acha que é sócio da Enel");
    }
  }

  return classifica;
}
let tam = consumo.length;
let resultado = analisarConsumo(consumo);
for (let i = 0; i < tam; i++) {
  if (resultado[i] == "Econômico" || resultado[i] == "No Limite") {
    console.log(` O aparelho ${i + 1}: Econômico `);
  } else {
    console.log(` O aparelho ${i + 1}: Alto Consumo `);
  }
}

// A saída foi adaptada para seguir o exemplo do enunciado. Assim, as classificações "Econômico" e "No Limite" são exibidas como "Econômico", enquanto "Acha que é sócio da Enel" é exibida como "Alto Consumo".

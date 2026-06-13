//usuário entra com a frase
let phrasesOriginal = prompt("Digite um frase");

//criando uma segunda variável para guardar palavras sem espaços
phrasesSecondary = phrasesOriginal.replace(/\s+/g, "");

//criando um contador para palavras simetricas
let symmetrical_word = 0;
//criando um for para comparar as palavras simetricas
for (let i = 0; i < phrasesSecondary.length / 2; i++) {
  if (
    phrasesSecondary[i].toLowerCase() ==
    phrasesSecondary[phrasesSecondary.length - 1 - i].toLowerCase()
  ) {
    symmetrical_word++;
  }
}

// confirmação se é ou não políndromo
if (symmetrical_word == Math.ceil(phrasesSecondary.length / 2)) {
  console.log(" A frase digitada é um palíndromo");
} else {
  console.log(" A frase digitada NÃO é um palíndromo");
}

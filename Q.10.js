//array vazio para armazenar os jogadores cadastrados
let time = [];

//criando uma função
function adicionarJogador(name, age, position, score) {
  //criando um objeto
  let football_player = {
    //nome do jogador
    nome: name,
    //idade do jogador
    idade: age,
    //posição do jogador
    posição: position,
    //pontuação
    pontuação: score,
  };
  //adiciona ao array os objetos
  time.push(football_player);
}

// criando uma função para pesquisar jogadores por posição
function buscarPorPosicao(player_position) {
  //criando uma constante para validação no laço
  const posicoesValidas = ["GOL", "ZAG", "LAT", "MEI", "ATA"];
  // laço até o usuário digitar corretamente
  while (!posicoesValidas.includes(player_position.toUpperCase())) {
    player_position = prompt(
      "Digite a posição do jogador com as iniciais: (GOL, ZAG, LAT, MEI ou ATA):",
    ).toUpperCase();
  }

  //procurando as posições no array time
  let found = false;
  for (let i = 0; i < time.length; i++) {
    if (time[i].posição == player_position) {
      console.log(` ${time[i].nome} - ${time[i].posição}  `);
      found = true;
    }
  }
  if (!found) {
    console.log("Não há jogadores nesta posição");
  }
}

//criando a função listar time
function listarTime(time) {
  let player_exist = false;
  //usar um laço para imprimir os jogadores pelos nomes
  for (let i = 0; i < time.length; i++) {
    console.log(time[i].nome);
    player_exist = true;
  }
  if (!player_exist) {
    console.log("Não há jogadores cadastrados");
  }
}
//criando uma função para calcular a média
function calcularPontuacaoMedia(time) {
  if (time.length == 0) {
    return "Nenhum jogador cadastrado para calcular a média.";
  }

  let acc = 0;

  for (let i = 0; i < time.length; i++) {
    acc += Number(time[i].pontuação);
  }
  //crianado uma variável para calcular a média
  let md = acc / time.length;

  return `A média de pontuação dos jogadores foi ${md.toFixed(2)}`;
}

key = Number(
  prompt(
    "Digite o número da opção que deseja fazer:\n" +
      "1 - Adicionar jogador\n" +
      "2 - Buscar por posição\n3 - Listar time\n4- Calcular pontuação média \n5 - Sair",
  ),
);

//criando as variáveis que levarão os valores dos objetos
let name;
let age;
let position;
let score;
// criando um menu com um laço

while (key != 5) {
  switch (key) {
    // se a chave for 1 o jogador sera cadastrado
    case 1:
      name = prompt("Digite o nome do jogador");
      // Enquanto o nome for vazio, nulo ou só espaços, continua pedindo
      while (!name || name.trim() == "") {
        name = prompt("Por favor, digite um nome válido:");
      }

      // Enquanto a entrada for vazia, só espaços ou não for número, repete
      age = prompt("Digite apenas números para a idade:");
      while (age.trim() === "" || isNaN(age)) {
        age = prompt("Digite apenas números para a idade:");
      }

      //posição
      position = prompt(
        "Digite a posição do jogador com as iniciais: (GOL, ZAG, LAT, MEI ou ATA):",
      ).toUpperCase();
      const posicoesValidas = ["GOL", "ZAG", "LAT", "MEI", "ATA"];

      while (!posicoesValidas.includes(position.toUpperCase())) {
        position = prompt(
          "Digite a posição do jogador com as iniciais: (GOL, ZAG, LAT, MEI ou ATA):",
        );
      }

      score = prompt("Digite a pontuação do jogador");
      while (score.trim() === "" || isNaN(score)) {
        score = prompt("Digite apenas números para a pontuação");
      }
      adicionarJogador(name, age, position, score);
      alert("Jogador adicionado com sucesso!");
      break;
    // se a chave for 2 o programa irá buscar o jogador por posição
    case 2:
      let player_position = prompt(
        "Digite as iniciais da posição que você quer pesquisar\n opções: \n(GOL) goleiro\n (LAT) lateral\n(ZAG) zagueiro\n(MEI) meio Campista\n(ATA) atacante ",
      ).toUpperCase();
      buscarPorPosicao(player_position);
      break;

    case 3:
      listarTime(time);
      break;

    case 4:
      console.log(calcularPontuacaoMedia(time));
      break;

    // valor inválido
    default:
      alert("Valor inválido!");
      break;
  }

  // Perguntar a próxima ação e voltar para o while
  key = Number(
    prompt(
      "Digite o número da opção que deseja fazer:\n" +
        "1 - Adicionar jogador\n" +
        "2 - Buscar por posição\n3 - Listar time\n4- Calcular pontuação média \n5 - Sair",
    ),
  );
}
alert("Programa encerrado.");

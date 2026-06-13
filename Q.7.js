//criando uma chave para verificação
let key;
//criando um array vazio
let queue = [];
//criando uma variável
let newClient;
//Menu interativo
key = Number(
  prompt(
    "Seja bem-vindo(a) à Central de Atendimento\n" +
      "Digite qual ação deseja fazer:\n" +
      "1 - Novo Cliente\n2 - Atender Cliente\n3 - Sair",
  ),
);
//Laço para validar as chaves corretas
while (key != 3) {
  switch (key) {
    // se o usuário digitou 1 ele quer adicionar um cliente
    case 1:
      newClient = prompt("Digite o seu nome:");
      queue.push(newClient);
      alert(`${newClient} foi adicionado à fila.`);
      break;

    // se o usuário digitou 2 ele quer atender um cliente
    case 2:
      if (queue.length == 0) {
        alert("Nenhum cliente na fila para ser atendido.");
      } else {
        let atendido = queue.shift();
        alert(`Cliente atendido: ${atendido}`);
      }
      break;

    // se o usuário digitar valores invalidos
    default:
      alert("Valor inválido!");
      break;
  }

  // Mostrar a fila
  console.log("Fila atual:");
  if (queue.length > 0) {
    for (let i = 0; i < queue.length; i++) {
      console.log(`${i + 1}º - ${queue[i]}`);
    }
  } else {
    console.log("Fila vazia.");
  }

  // Perguntar a próxima ação e atualiza a chave key
  key = Number(
    prompt(
      "Digite qual ação deseja fazer:\n" +
        "1 - Novo Cliente\n2 - Atender Cliente\n3 - Sair",
    ),
  );
}
//encerra o programa
alert("Programa encerrado.");

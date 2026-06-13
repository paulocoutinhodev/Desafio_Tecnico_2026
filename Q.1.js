let num; // criando um variavel
num = 3; //atribuindo o valor 3 como exemplo
alert(
  ` R$ ${num.toFixed(2)} convertido para dólar fica US$ ${
    (num / 5.7).toFixed(2) // imprimir a mensagem
  } e para euro fica € ${(num / 6.1).toFixed(2)} `,
);

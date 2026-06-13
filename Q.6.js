const booksByCategory = [
  {
    category: "Romance",
    books: [
      { title: "O Sol Também é Uma Estrela", author: "Nicola Yoon" },

      { title: "O Noivo da Minha Melhor Amiga", author: "Emily Gin" },

      { title: "Orgulho e Preconceito", author: "Jane Austen" },
    ],
  },
  {
    category: "Fantasia",
    books: [
      { title: "Harry Potter e a Pedra Filosofal", author: "J.K. Rowling" },

      { title: "O Hobbit", author: "J.R.R. Tolkien" },

      { title: "Eragon", author: "Christopher Paolini" },

      { title: "O Nome do Vento", author: "Patrick Rothfuss" },
    ],
  },
  {
    category: "Suspense",
    books: [
      { title: "A Garota no Trem", author: "Paula Hawkins" },

      { title: "O Silêncio dos Inocentes", author: "Thomas Harris" },
    ],
  },
  {
    category: "Ficção Científica",
    books: [
      { title: "Duna", author: "Frank Herbert" },

      { title: "Neuromancer", author: "William Gibson" },

      { title: "Fundação", author: "Isaac Asimov" },

      { title: "1984", author: "George Orwell" },

      { title: "O Fim da Infância", author: "Arthur C. Clarke" },
    ],
  },
];

//criando uma função

function authors(booksByCategory) {
  //Criando um array para adicionar os autores
  let array_author = [];
  //percorrer o array em cada books
  for (let i = 0; i < booksByCategory.length; i++) {
    for (let j = 0; j < booksByCategory[i].books.length; j++) {
      //criando um filtro para que não seja adicionado autores repetidos
      if (array_author.includes(booksByCategory[i].books[j].author) == false) {
        // caso passe do filtro os autores são adicionados ao array
        array_author.push(booksByCategory[i].books[j].author);
      }
    }
  }
  // retorno
  return array_author;
}

//imprimir
console.log(authors(booksByCategory));

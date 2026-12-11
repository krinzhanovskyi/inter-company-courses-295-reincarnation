import express from "express";

const app = express();
const port = 3000;

app.use(express.json());

let books = [
  {
    isbn: "9780140328721",
    title: "Matilda",
    year: "1988",
    author: "Roald Dahl",
  },
  {
    isbn: "9780451524935",
    title: "1984",
    year: 1949,
    author: "George Orwell",
  },
  {
    isbn: "9780547928227",
    title: "The Hobbit",
    year: 1937,
    author: "J. R. R. Tolkien",
  },
];

app.get("/books", (req, res) => {
  res.status(200);
  res.json(books);
});

app.get("/books/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  const book = books.find((book) => book.isbn === isbn);
  if (!book) {
    return res.status(404).send("Buch ist nicht gefunden");
  } else {
    return res.status(200).json(book);
  }
});

app.post("/books", (req, res) => {
  const newbook = req.body;
  books.push(newbook);

  return res.status(201).json(newbook);
});

app.put("/books/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  const newbook = req.body;
  const index = books.findIndex((book) => book.isbn === isbn);

  if (index === -1) {
    return res.status(404).send("Buch ist nicht gefunden");
  } else {
    books[index] = newbook;
    return res.status(200).json(newbook);
  }
});

app.delete("/books/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  const index = books.findIndex((book) => book.isbn === isbn);

  if (index === -1) {
    return res.status(404).send("Buch ist nicht gefunden");
  } else {
    books.splice(index, 1);
    return res.status(204);
  }
});

app.listen(port, () => {
  console.log(`Server läuft auf Port ${port}`);
});

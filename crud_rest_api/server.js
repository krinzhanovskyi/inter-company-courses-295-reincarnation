import express from "express";
import session from "express-session";

const app = express();
const port = 3000;

app.use(express.json());

app.use(
  session({
    secret: "bibliothek",
    resave: false,
    saveUninitialized: false,
  }),
);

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

function validateBook(book) {
  if (!book.title || !book.year || !book.author || !book.isbn) {
    return false;
  } else {
    return true;
  }
}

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

  if (!validateBook(newbook)) {
    return res.status(422).send("Etwas ist Leer!");
  }

  books.push(newbook);
  return res.status(201).json(newbook);
});

app.put("/books/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  const newbook = req.body;
  const index = books.findIndex((book) => book.isbn === isbn);

  if (!validateBook(newbook)) {
    return res.status(422).send("Etwas ist Leer!");
  }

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
    return res.status(204).end();
  }
});

app.patch("/books/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  const newbook = req.body;
  const index = books.findIndex((book) => book.isbn === isbn);

  if (index === -1) {
    return res.status(404).send("Das Buch ist nicht gefunden");
  }

  const updatedbook = { ...books[index], ...newbook };

  if (!validateBook(updatedBook)) {
    return res.status(422).send("Alle Attribute müssen ausgefüllt sein");
  }

  books[index] = updatedBook;

  return res.status(200).json(updatedbook);
});

app.post("/login", (req, res) => {
  const { email, password } = req.body ?? {};

  if (email !== "alex@gmail.com" || password !== "1234") {
    return res.status(401).send("Ungültige Zugangsdaten");
  }

  req.session.email = email;
  res.status(201).json({ email, password });
});

app.get("/verify", (req, res) => {
  const email = req.session.email;

  if (!email) {
    return res.status(401).send("nicht gültig");
  }

  res.status(200).json({ email });
});

app.delete("/logout", (req, res) => {
  delete res.session.email;
  res.status(204).end();
});

app.listen(port, () => {
  console.log(`Server läuft auf Port ${port}`);
});

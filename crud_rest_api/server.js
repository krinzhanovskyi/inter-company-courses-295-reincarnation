import express from "express";
import session from "express-session";
import { readFileSync } from "node:fs";
import swaggerUi from "swagger-ui-express";

const app = express();
const port = 3000;
const swaggerDocument = JSON.parse(
  readFileSync(new URL("./swagger.json", import.meta.url), "utf8"),
);

app.use(express.json());
app.use("/swagger-ui", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use(
  session({
    secret: "bibliothek",
    resave: false,
    saveUninitialized: false,
  }),
);

const books = [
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

  if (!validateBook(updatedbook)) {
    return res.status(422).send("Alle Attribute müssen ausgefüllt sein");
  }

  books[index] = updatedbook;

  return res.status(200).json(updatedbook);
});

app.post("/login", (req, res) => {
  const { email, password } = req.body ?? {};

  if (email !== "alex@gmail.com" || password !== "1234") {
    return res.status(401).send("Ungültige Zugangsdaten");
  }

  req.session.email = email;
  res.status(201).json({ email });
});

app.get("/verify", (req, res) => {
  const email = req.session.email;

  if (!email) {
    return res.status(401).send("nicht gültig");
  }

  res.status(200).json({ email });
});

app.delete("/logout", (req, res) => {
  delete req.session.email;
  res.status(204).end();
});

let lends = [];

app.use("/lends", (req, res, next) => {
  if (!req.session.email) {
    return res.status(401).send("Nicht angemeldet");
  }

  next();
});

app.get("/lends", (_, res) => {
  res.json(lends);
});

app.get("/lends/:id", (req, res) => {
  const id = req.params.id;
  const lend = lends.find((l) => l.id === id);
  if (lend) {
    res.json(lend);
  } else {
    res.status(404).send("Ausleihe nicht gefunden");
  }
});

app.post("/lends", (req, res) => {
  const { customerId, isbn } = req.body ?? {};
  if (!customerId || !isbn) {
    return res.status(422).send("customerId und isbn sind erforderlich");
  }
  const book = books.find((b) => b.isbn === isbn);
  if (!book) {
    return res.status(404).send("Buch nicht gefunden");
  }
  const isBookLent = lends.some((l) => l.isbn === isbn && !l.returnedAt);
  if (isBookLent) {
    return res.status(409).send("Buch ist bereits ausgeliehen");
  }
  const customerLends = lends.filter(
    (l) => l.customerId === customerId && !l.returnedAt,
  );
  if (customerLends.length >= 3) {
    return res.status(403).send("Kunde hat bereits 3 offene Ausleihen");
  }
  const newLend = {
    id: `${Date.now()}`,
    customerId,
    isbn,
    borrowedAt: new Date().toISOString(),
    returnedAt: null,
  };
  lends = [...lends, newLend];
  res.status(201).json(newLend);
});

app.delete("/lends/:id", (req, res) => {
  const id = req.params.id;
  const lend = lends.find((l) => l.id === id);
  if (lend) {
    lend.returnedAt = new Date().toISOString();
    res.status(204).send();
  } else {
    res.status(404).send("Ausleihe nicht gefunden");
  }
});

app.listen(port, () => {
  console.log(`Server läuft auf Port ${port}`);
});

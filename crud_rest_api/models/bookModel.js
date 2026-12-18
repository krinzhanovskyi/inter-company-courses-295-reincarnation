export const books = [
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

export function validateBook(book) {
  return Boolean(book?.title && book?.year && book?.author && book?.isbn);
}

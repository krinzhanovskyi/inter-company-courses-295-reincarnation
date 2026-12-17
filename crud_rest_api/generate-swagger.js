import { fileURLToPath } from "node:url";
import swaggerAutogen from "swagger-autogen";

const bookProperties = {
  isbn: { type: "string", example: "9780140328721" },
  title: { type: "string", example: "Matilda" },
  year: { oneOf: [{ type: "integer" }, { type: "string" }], example: 1988 },
  author: { type: "string", example: "Roald Dahl" },
};

const lendProperties = {
  customerId: { type: "string", example: "kunde-1" },
  isbn: bookProperties.isbn,
};

const document = {
  info: {
    version: "1.0.0",
    title: "Bibliotheksverwaltung",
    description:
      "REST API für Bücher und Ausleihen. Für Ausleihen zuerst `POST /login` mit `email` und `password` senden. Bei Status 201 das Cookie `connect.sid` für Anfragen an `/lends` mitsenden.",
  },
  servers: [{ url: "/" }],
  tags: [
    { name: "Book", description: "Bücher im Katalog verwalten" },
    { name: "Lend", description: "Ausleihen und Rückgaben verwalten" },
  ],
  components: {
    securitySchemes: {
      sessionCookie: { type: "apiKey", in: "cookie", name: "connect.sid" },
    },
    "@schemas": {
      Book: {
        type: "object",
        required: Object.keys(bookProperties),
        properties: bookProperties,
      },
      BookPatch: {
        type: "object",
        properties: bookProperties,
      },
      LendInput: {
        type: "object",
        required: Object.keys(lendProperties),
        properties: lendProperties,
      },
      Lend: {
        type: "object",
        required: ["id", "customerId", "isbn", "borrowedAt", "returnedAt"],
        properties: {
          id: { type: "string", example: "1765972800000" },
          ...lendProperties,
          borrowedAt: { type: "string", format: "date-time" },
          returnedAt: { type: "string", format: "date-time", nullable: true },
        },
      },
    },
  },
};

const generate = swaggerAutogen({
  openapi: "3.0.3",
  autoBody: false,
  autoResponse: false,
});
const outputFile = fileURLToPath(new URL("./swagger.json", import.meta.url));
const serverFile = fileURLToPath(new URL("./server.js", import.meta.url));

const result = await generate(outputFile, [serverFile], document);
if (!result.success) {
  process.exitCode = 1;
}

import express from "express";

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const port = 3000;
const names = [
  "Alice",
  "Bob",
  "Charlie",
  "David",
  "Eve",
  "Frank",
  "Grace",
  "Heidi",
  "Ivan",
  "Judy",
  "Karl",
  "Leo",
  "Mallory",
  "Nina",
  "Oscar",
  "Peggy",
  "Quentin",
  "Rupert",
  "Sybil",
  "Trent",
];

const person = {
  vorname: "Alex",
  alter: 18,
  wohnort: "Zürich",
};

app.get("/now", (req, res) => {
  const time = new Date().toLocaleTimeString();
  res.status(200);
  res.type("text/plain");
  res.send(`Es ist ${time} Uhr.`);
});

app.get("/nowb", (req, res) => {
  const timezone = req.query.tz;
  const timeb = new Date().toLocaleTimeString("de-CH", {
    timeZone: timezone,
  });
  res.status(200);
  res.type("text/plain");
  res.send(`Es ist ${timeb}`);
});

app.get("/zli", (req, res) => {
  res.status(200);
  res.type("text/plain");
  res.redirect(302, "https://www.zli.ch");
});

app.get("/name", (req, res) => {
  const index = Math.floor(Math.random() * names.length);
  res.status(200);
  res.type("text/plain");
  res.send(`Name wäre: ${names[index]}`);
});

app.post("/name", (req, res) => {
  const name = req.body.name;
  names.push(name);
  console.log(names);
  res.status(201);
  res.type("text/plain");
  res.send(`Name hinzugefügt: ${name}`);
});

app.delete("/name", (req, res) => {
  const name = req.query.name;
  const index = names.indexOf(name);
  names.splice(index, 1);
  console.log(names);
  res.status(204).end();
});

app.get("/html", (req, res) => {
  res.status(200);
  res.type("text/html");
  res.sendFile("index.html", { root: process.cwd() });
});

app.get("/image", (req, res) => {
  res.status(200);
  res.type("png");
  res.sendFile("./image.png", { root: process.cwd() });
});

app.get("/teapot", (req, res) => {
  res.status(200);
  res.type("text/plain");
  res.sendStatus(418);
});

app.get("/user-agent", (req, res) => {
  const browser = req.get("User-agent");
  res.status(200);
  res.type("text/plain");
  res.send(`User agent: ${browser}`);
});

app.get("/secret", (req, res) => {
  res.status(403);
  res.type("text/plain");
  res.send("");
});

app.get("/secret2", (req, res) => {
  const auth = req.get("Authorization");
  if (auth === "Basic aGFja2VyOjEyMzQ=") {
    res.sendStatus(200);
  } else {
    res.sendStatus(401);
  }
});

app.get("/chuck", async (req, res) => {
  const response = await fetch("https://api.chucknorris.io/jokes/random");
  const data = await response.json();
  const name = req.query.name;
  const result = data.value.replaceAll("Chuck Norris", name);
  res.status(200);
  res.type("text/plain");
  res.send(result);
});

app.get("/xml", (req, res) => {
  res.status(200);
  res.type("application/xml");
  res.sendFile("./data.xml", { root: process.cwd() });
});

app.get("/me", (req, res) => {
  res.status(200);
  res.type("application/json");
  res.json(person);
});

app.patch("/me", (req, res) => {
  const changes = req.body;
  Object.assign(person, changes);
  res.status(200);
  res.type("application/json");
  res.json(person);
});

app.listen(port, () => {
  console.log(`Server läuft auf dem Port: ${port}`);
  console.log(`http://localhost:${port}`);
});

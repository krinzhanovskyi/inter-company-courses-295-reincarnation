import express from "express";

const app = express();
const port = 3000;

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use((req, res, next) => {
  const start = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(`Antwortzeit: ${duration} ms`);
  });

  next();
});

app.use((req, res, next) => {
  const token = req.get("X-Auth-Token");

  if (!token) {
    return res.status(401).send("Unauthorized");
  }

  next();
});

app.use((req, res, next) => {
  setTimeout(() => {
    next();
  }, 2000);
});

app.get("/ping", (req, res) => {
  res.status(200).send("pong");
});

app.post("/echo", (req, res) => {
  res.status(200).json(req.body);
});

app.listen(port, () => {
  console.log(`Server läuft auf Port ${port}`);
});

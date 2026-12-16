import express from "express";
import session from "express-session";

const app = express();
const port = 3000;
const challenge = 'Basic realm="Private", charset = "UTF-8"';

app.use(express.json());

app.use(
  session({
    secret: "uebung-7-2-session",
    resave: false,
    saveUninitialized: false,
  }),
);

app.get("/public", (req, res) => {
  res.send("öffentlicher bereich");
});

app.get("/private", (req, res) => {
  const credentials = "zli:zli1234";
  const decodedCredentials = Buffer.from(credentials, "utf8").toString(
    "base64",
  );
  const expectedAuth = "Basic " + decodedCredentials;

  if (req.get("Authorization") === expectedAuth) {
    return res.status(200).send("Privater Bereich");
  } else {
    return res
      .set("WWW-Authenticate", challenge)
      .status(401)
      .send("Anmeldung erforderlich");
  }
});

app.post("/name", (req, res) => {
  const name = req.body?.name;

  if (typeof name !== "string" || name.trim() === "") {
    return res.status(400).send("Bitte die Name eingeben");
  } else {
    req.session.name = name.trim();
    res.send("Die Name ist eingegeben!");
  }
});

app.get("/name", (req, res) => {
  const name = req.session.name;

  if (name === undefined) {
    return res.status(404).send("Kein Name gespeichert");
  } else {
    res.send(name);
  }
});

app.delete("/name", (req, res) => {
  if (req.session.name === undefined) {
    return res.status(404).send("Kein Name gespeichert");
  } else {
    delete req.session.name;
    res.status(204).end();
  }
});

app.listen(port, () => {
  console.log("Server läuft auf dem Port:" + port);
});

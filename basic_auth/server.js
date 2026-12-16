import express from "express";

const app = express();
const port = 3000;
const challenge = 'Basic realm="Private", charset = "UTF-8"';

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

app.listen(port, () => {
  console.log("Server läuft auf dem Port:" + port);
});

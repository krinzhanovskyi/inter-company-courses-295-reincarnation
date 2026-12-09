import express from "express";
import fs from "node:fs/promises";

const app = express();
const port = 3000;

let places = [];

fs.readFile("./AMTOVZ_CSV_LV95.csv", "utf-8")
  .then((data) => {
    const lines = data.split("\n");

    lines.forEach((line, index) => {
      if (index === 0) return;

      const [placeName, zip] = line.split(";");
      places.push({ placeName, zip });
    });

    console.log("Ortschaften geladen:", places.length);
  })
  .catch((err) => {
    console.error("Fehler beim Lesen:", err);
  });

app.get("/weather/:location", (request, response) => {
  const location = request.params.location;

  console.log(`Anfrage für Wetterdaten von ${location}`);

  const foundPlace = places.find(
    (entry) => entry.placeName.toLowerCase() === location.toLowerCase(),
  );

  if (!foundPlace) {
    return response.status(404).send(`Ort nicht gefunden`);
  }

  response.json(foundPlace);
});

app.listen(port, () => {
  console.log(`Server läuft auf Port: ${port}`);
});

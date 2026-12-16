// Aufgabe 2.4: Asynchrone Programmierung mit fetch

// 2.4.1: DELETE mit then, catch und finally
function deleteWithPromises() {
  return fetch("https://httpbin.org/status/403", { method: "DELETE" })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP-Fehler ${response.status}`);
      }
    })
    .catch((error) => {
      console.error(error.message);
    })
    .finally(() => {
      console.log("Anfrage abgeschlossen");
    });
}

// 2.4.2: DELETE mit async/await
async function deleteWithAwait() {
  try {
    const response = await fetch("https://httpbin.org/status/403", {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error(`HTTP-Fehler ${response.status}`);
    }
  } catch (error) {
    console.error(error.message);
  } finally {
    console.log("Anfrage abgeschlossen");
  }
}

// 2.4.3: Drei parallele Anfragen mit Promise.all
async function fetchInParallel() {
  const delays = [1, 2, 3];
  const requests = delays.map(async (seconds) => {
    const response = await fetch(`https://httpbin.org/delay/${seconds}`);
    if (!response.ok) {
      throw new Error(`HTTP-Fehler ${response.status}`);
    }
    return response.json();
  });

  try {
    const results = await Promise.all(requests);
    console.log(results);
  } catch (error) {
    console.error("Fehler bei den parallelen Anfragen:", error.message);
  }
}

// 2.4.4: Anfrage bei Fehlern wiederholen
async function fetchWithRetry(url, retries) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP-Fehler ${response.status}`);
      }
      return response;
    } catch (error) {
      if (attempt === retries) {
        throw error;
      }
      console.log(`Versuch ${attempt + 1} fehlgeschlagen. Neuer Versuch.`);
    }
  }
}

async function main() {
  await deleteWithPromises();
  await deleteWithAwait();
  await fetchInParallel();
  await fetchWithRetry("not-a-url", 2).catch((error) => {
    console.error("Letzter Fehler:", error.message);
  });
}

main();

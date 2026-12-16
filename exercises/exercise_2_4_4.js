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

      console.log(`Versuch ${attempt + 1} fehlgeschlagen. Neuer Versuch…`);
    }
  }
}

fetchWithRetry("not-a-url", 2).catch((error) => {
  console.error("Letzter Fehler:", error.message);
});

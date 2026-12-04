const url = "https://httpbin.org/status/403";

fetch(url, { method: "DELETE" })
  .then((response) => {
    if (!response.ok) {
      throw new Error(`HTTP-error ${response.status}`);
    }
  })
  .catch((error) => {
    console.error(error.message);
  })
  .finally(() => {
    console.log("Anfrage abgeschlossen");
  });

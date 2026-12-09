const url = "https://httpbin.org/status/403";

fetch(url, { method: "DELETE" }) // gives promise; than gives console.log("no return value");
  .then((response) => {
    if (!response.ok) {
      // if incorrect output then
      throw new Error(`HTTP-error ${response.status}`); // show error with status
    }
  })
  .catch((error) => {
    // take error
    console.error(error.message);
  })
  .finally(() => {
    // end  and issue
    console.log("Anfrage abgeschlossen");
  });

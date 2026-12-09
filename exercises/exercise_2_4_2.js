const url = "https://httpbin.org/status/403";

async function deleteRequest() {
  // definition new function
  try {
    // start trying
    const response = await fetch(url, { method: "DELETE" }); //
    if (!response.ok) {
      // if incorrect output then
      throw new Error(`HTTP-error ${response.status}`); // show error with status
    }
  } catch (error) {
    // taked error
    console.error(error.message); // showing error
  } finally {
    // end of programm
    console.log("Anfrage abgeschlossen"); // massage about end
  }
}

deleteRequest(); // starting programm

async function fetchWithRetry(url, retries) {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP-Fehler ${response.status}`);
    }

    return response;
  } catch (error) {
    console.error(error.message);
  }
}

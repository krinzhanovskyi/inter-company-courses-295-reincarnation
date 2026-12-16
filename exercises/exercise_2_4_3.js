const delays = [1, 2, 3];

const requests = delays.map((seconds) => {
  const url = `https://httpbin.org/delay/${seconds}`;

  return fetch(url).then((response) => response.json());
});

Promise.all(requests).then((results) => {
  console.log(results);
});

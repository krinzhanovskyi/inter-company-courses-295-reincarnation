async function simulateDelay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function addAfterDelay(a, b, ms) {
  await simulateDelay(ms);
  return a + b;
}

console.log("Das ergebnis ist:", await addAfterDelay(3, 7, 2000));

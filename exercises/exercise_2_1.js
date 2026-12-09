function double(value, callback) {
  const doubled = value * 2;
  callback(doubled);
}

double(5, function (result) {
  console.log("Das ergebnis ist:", result);
});

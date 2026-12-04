let sum = 0;
let i = 2;

for (i; i < process.argv.length; i++) {
  const number = Number(process.argv[i]);
  sum += number;
}

console.log(sum);

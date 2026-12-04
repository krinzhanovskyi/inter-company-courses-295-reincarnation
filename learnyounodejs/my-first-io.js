const fs = require("fs");
const filePath = process.argv[2];
const buffer = fs.readFileSync(filePath);
const text = buffer.toString();
const parts = text.split("\n");
const newlineCount = parts.length - 1;

console.log(newlineCount);

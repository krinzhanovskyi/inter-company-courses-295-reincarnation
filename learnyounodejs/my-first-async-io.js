const fs = require('node:fs')

fs.readFile(process.argv[2], 'utf8', (err, text) => {
  if (err) throw err
  console.log(text.split('\n').length - 1)
})

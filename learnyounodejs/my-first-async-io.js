const fs = require('node:fs')

fs.readFile(process.argv[2], 'utf8', (err, text) => {
  if (err) {
    console.error(err.message)
    process.exitCode = 1
    return
  }

  console.log(text.split('\n').length - 1)
})

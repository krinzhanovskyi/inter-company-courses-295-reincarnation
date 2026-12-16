const fs = require('node:fs')
const path = require('node:path')
const extension = '.' + process.argv[3]

fs.readdir(process.argv[2], { withFileTypes: true }, (err, entries) => {
  if (err) {
    console.error(err.message)
    process.exitCode = 1
    return
  }

  for (const entry of entries) {
    if (entry.isFile() && path.extname(entry.name) === extension) {
      console.log(entry.name)
    }
  }
})

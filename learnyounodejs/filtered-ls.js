const fs = require('node:fs')
const path = require('node:path')
const extension = '.' + process.argv[3]

fs.readdir(process.argv[2], (err, names) => {
  if (err) throw err
  names.filter(name => path.extname(name) === extension).forEach(name => console.log(name))
})

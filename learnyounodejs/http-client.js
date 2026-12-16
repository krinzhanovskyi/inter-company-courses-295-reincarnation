const http = require('node:http')

function reportError (err) {
  console.error(err.message)
  process.exitCode = 1
}

http.get(process.argv[2], response => {
  response.setEncoding('utf8')
  response.once('error', reportError)
  response.on('data', chunk => console.log(chunk))
}).once('error', reportError)

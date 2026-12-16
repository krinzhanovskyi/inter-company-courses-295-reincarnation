const http = require('node:http')

function reportError (err) {
  console.error(err.message)
  process.exitCode = 1
}

http.get(process.argv[2], response => {
  let body = ''
  response.setEncoding('utf8')
  response.once('error', reportError)
  response.on('data', chunk => { body += chunk })
  response.on('end', () => {
    console.log(body.length)
    console.log(body)
  })
}).once('error', reportError)

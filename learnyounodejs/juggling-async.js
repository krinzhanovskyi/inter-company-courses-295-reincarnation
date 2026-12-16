const http = require('node:http')

const urls = process.argv.slice(2, 5)
const results = new Array(urls.length)
let pending = urls.length

urls.forEach((url, index) => {
  http.get(url, response => {
    let body = ''
    response.setEncoding('utf8')
    response.on('data', chunk => { body += chunk })
    response.on('end', () => {
      results[index] = body
      pending -= 1
      if (pending === 0) results.forEach(result => console.log(result))
    })
  })
})

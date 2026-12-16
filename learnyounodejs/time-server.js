const net = require('node:net')

function pad (value) {
  return String(value).padStart(2, '0')
}

const server = net.createServer(socket => {
  const now = new Date()
  const date = [now.getFullYear(), pad(now.getMonth() + 1), pad(now.getDate())].join('-')
  const time = [pad(now.getHours()), pad(now.getMinutes())].join(':')
  socket.end(date + ' ' + time + '\n')
})

const port = Number(process.argv[2])

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  console.error('Invalid TCP port')
  process.exitCode = 1
} else {
  server.once('error', err => {
    console.error(err.message)
    process.exitCode = 1
  })
  server.listen(port, 'localhost')
}

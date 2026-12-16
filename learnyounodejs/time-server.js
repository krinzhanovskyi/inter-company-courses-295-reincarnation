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

server.listen(Number(process.argv[2]), 'localhost')

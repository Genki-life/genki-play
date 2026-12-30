// Package the branch preview for download from GitHub without a local server.
const fs = require('node:fs')
const read = path => fs.readFileSync(path, 'utf8')
const data = (path, type) => 'data:' + type + ';base64,' + fs.readFileSync(path).toString('base64')
const html = read('index.html')
  .replace(/<link rel="stylesheet" href="\.\/([^"]+)" \/>/g, (_, path) =>
    '<style>\n' + read(path).replace('fonts/genki-grid.woff2', data('fonts/genki-grid.woff2', 'font/woff2')) + '\n</style>')
  .replace('./logo.svg', data('logo.svg', 'image/svg+xml'))
  .replace(/<script src="\.\/([^"]+)"><\/script>/g, (_, path) =>
    '<script>\n' + read(path).replace(/<\/script/gi, '<\\/script') + '\n</script>')
fs.writeFileSync('pixel-art.html', html)

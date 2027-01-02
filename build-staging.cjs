// Keep the static preview separate from the development server and local tooling.
const fs = require('node:fs')
const path = require('node:path')
const out = path.join(__dirname, 'dist')
const files = [
  'index.html', 'logo.svg', 'styles.css', 'pixel-lobby.css', 'fonts/genki-grid.woff2',
  'audio.js', 'camera.js', 'pixel-sprites.js', 'office-lobby.js', 'lobby-api.js', 'pixel-lobby.js', 'round.js', 'app.js'
]
if (process.env.VERCEL_ENV === 'production') {
  throw new Error('This game build is for preview deployments only')
}
fs.rmSync(out, { recursive: true, force: true })
for (const file of files) {
  const target = path.join(out, file)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.copyFileSync(path.join(__dirname, file), target)
}

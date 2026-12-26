// Netlify は大文字を含む URL を小文字の URL へ転送していたので、小文字の URL がリンクや検索結果に残っている。
// Cloudflare は大文字と小文字を区別するため、小文字の URL を本来の URL へ転送する。
// Netlify で使うと転送がループするので、Netlify では何もしない。
const fs = require("fs")
const path = require("path")

if (process.env.NETLIFY) {
  process.exit(0)
}

const publicDir = path.join(__dirname, "..", "public")
const lines = fs
  .readdirSync(path.join(publicDir, "posts"))
  .filter(name => name !== name.toLowerCase())
  .flatMap(name => {
    const from = `/posts/${name.toLowerCase()}`
    const to = `/posts/${encodeURIComponent(name)}/`
    return [`${from} ${to} 301`, `${from}/ ${to} 301`]
  })

fs.writeFileSync(path.join(publicDir, "_redirects"), `${lines.join("\n")}\n`)
console.log(`Wrote ${lines.length} redirects`)

// Cópia local de arquivo único. Imagens e fontes são incorporadas ao HTML.
import { readFileSync as read, writeFileSync } from 'node:fs'
const file = (p) => read('dist' + p, 'utf8')
const data = (p, type) => 'data:' + type + ';base64,' + read('dist' + p).toString('base64')
let html = file('/index.html')
const js = file(html.match(/src="(\/assets\/[^"]+\.js)"/)[1])
const css = file(html.match(/href="(\/assets\/[^"]+\.css)"/)[1])
const fonts = css.replace(/\/fontes\/[a-zA-Z0-9.-]+\.woff2/g, (p) => data(p, 'font/woff2'))
const logo = data('/brasao.svg', 'image/svg+xml')
const art = data('/arte/herois.webp', 'image/webp')
const map = data('/arte/santuario.webp', 'image/webp')
const embed = js
  .replaceAll('"/arte/herois.webp"', '"' + art + '"')

html = html
  .replaceAll('/brasao.svg', logo)
  .replace('</head>', '<meta id="mapa-interno" content="' + map + '"></head>')
  .replace(
    /<script type="module".*?<\/script>/,
    () => '<script type="module">' + embed.replaceAll('</script', '<\\/script') + '</script>',
  )
  .replace(/<link rel="stylesheet".*?>/, () => '<style>' + fonts + '</style>')
const licenses = [
  'lucide-LICENSE.txt',
  ...['marcellus', 'montserrat', 'cinzel'].map((n) => 'fontes/' + n + '_OFL.txt'),
]
  .map((n) => file('/' + n))
  .join('\n')
writeFileSync('dist/Almas-Impuras-VTT.html', html + '\n<!--\n' + licenses.replaceAll('--', '—') + '\n-->')

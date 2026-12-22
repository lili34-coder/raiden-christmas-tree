// Produce the one file a static host needs. A personalized gift stays in dist/.
import { mkdirSync, readFileSync, readdirSync, writeFileSync, lstatSync, existsSync } from 'node:fs'
import { Script } from 'node:vm'
import { fileURLToPath } from 'node:url'

const args = process.argv.slice(2)
if (args.length && (args.length !== 2 || args[0] !== '--name')) {
  throw new Error('用法 node scripts/site.mjs [--name "昵称"]')
}

const name = args[1]?.trim()
if (args.length && (!name || name.length > 24 || /[\u0000-\u001f\u007f]/.test(name))) {
  throw new Error('请输入单行昵称，最多 24 个 UTF-16 代码单元。')
}

const root = new URL('../', import.meta.url)
const target = new URL('dist/', root)
const file = new URL('index.html', target)
const dir = fileURLToPath(target).replace(/[\\/]$/, '')
if (existsSync(dir) && (lstatSync(dir).isSymbolicLink() ||
    readdirSync(dir).some(entry => entry !== 'index.html') ||
    (existsSync(file) && !lstatSync(file).isFile()))) {
  throw new Error('dist 不是独立的输出目录，请先移走其中其他内容。')
}

let page = readFileSync(new URL('index.html', root), 'utf8')
if (name) {
  const escaped = name.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  const marker = '<meta name="recipient" content="旅行者">'
  if (!page.includes(marker)) throw new Error('请检查默认称呼。')
  page = page.replace(marker, () => '<meta name="recipient" content="' + escaped + '">')
    .replace(/<button\b[^>]* id="custom"[^>]*>[\s\S]*?<\/button>/, '')
    .replace(/<dialog id="customize"[\s\S]*?<\/dialog>/, '')
    .replace(/<script id="authorTools">[\s\S]*?<\/script>/, '')
  if (/id="(?:custom|customize|authorTools)"/.test(page)) throw new Error('请检查定制入口。')
}

const scripts = [...page.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)]
if (scripts.length !== (name ? 2 : 3)) throw new Error('请检查 HTML 中的脚本数量。')
for (const [, source] of scripts) new Script(source)
mkdirSync(target, {recursive:true})
writeFileSync(file, page)
console.log(name ? '已生成 dist/index.html 收礼版，文件中含昵称。' : '已生成 dist/index.html 通用版。')


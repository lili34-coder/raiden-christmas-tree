import { readFileSync, writeFileSync } from 'node:fs'
import { Script } from 'node:vm'

const src = new URL('../src/', import.meta.url)
const target = new URL('../index.html', import.meta.url)

function readText(filename) {
  return readFileSync(new URL(filename, src), 'utf8').replaceAll('\r\n', '\n')
}

// 场景脚本共享一个闭包。按依赖顺序合并，保留分号来隔开相邻的脚本。
const sceneFiles = [
  'sky.js',
  'particles.js',
  'effects.js',
  'ornaments.js',
  'gift-box.js',
  'greeting.js',
  'player.js',
]

const handwriting = readFileSync(new URL('handwriting.png', src)).toString('base64')
const sections = {
  audio: readText('audio.js'),
  scene: sceneFiles.map(readText).join('\n;\n').replace('{{handwriting}}', handwriting),
  editor: readText('editor.js'),
}

// 使用函数插入原文，防止脚本中的美元符号被按替换模式解析。
const template = readText('template.html').trimEnd()
const html = template.replace(/{{(audio|scene|editor)}}/g, (_, name) => sections[name])

// 在写入前解析内联脚本，不执行任何浏览器代码。
const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)]
if (scripts.length !== 3 || !html.includes('data:image/png;base64,' + handwriting)) {
  throw new Error('请检查网页模板中的脚本占位符和祝福手写图。')
}
for (const [, code] of scripts) new Script(code)

writeFileSync(target, html)
console.log(`已生成 index.html（${Buffer.byteLength(html)} 字节）`)

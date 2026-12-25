// Genera docs/prompts-faltantes-<saga>.md con solo los prompts cuyas imágenes todavía no existen.
// Uso: npm run prompts:faltantes
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const sources: Record<string, { file: string; title: string }> = {
  'star-wars': { file: 'docs/prompts-imagenes.md', title: 'Star Wars' },
  'lord-of-the-rings': { file: 'docs/prompts-imagenes-lotr.md', title: 'El Señor de los Anillos' },
  'harry-potter': { file: 'docs/prompts-imagenes-hp.md', title: 'Harry Potter' },
}

for (const [saga, { file, title }] of Object.entries(sources)) {
  const lines = readFileSync(file, 'utf8').split('\n')
  const firstSection = lines.findIndex((l) => l.startsWith('## '))
  const intro = lines.slice(1, firstSection).join('\n').trim()

  type Section = { heading: string; folder: string; blocks: string[][]; done: number }
  const sections: Section[] = []
  let block: string[] | null = null
  for (const line of lines.slice(firstSection)) {
    const sec = line.match(/^## .*`(.+?)`/)
    if (sec) {
      sections.push({ heading: line, folder: sec[1], blocks: [], done: 0 })
      block = null
      continue
    }
    const item = line.match(/^### .*`(.+?)`/)
    const current = sections[sections.length - 1]
    if (item && current) {
      const id = item[1].replace(/\.\w+$/, '')
      const exists = ['webp', 'png', 'svg'].some((ext) => existsSync(`${current.folder}${id}.${ext}`))
      if (exists) {
        current.done++
        block = null
      } else {
        block = [line]
        current.blocks.push(block)
      }
      continue
    }
    if (block) block.push(line)
  }

  const missing = sections.reduce((n, s) => n + s.blocks.length, 0)
  const done = sections.reduce((n, s) => n + s.done, 0)
  const out = [
    `# Prompts que faltan — ${title}`,
    '',
    `Faltan **${missing}** imágenes (ya hay ${done}). Este archivo se regenera con \`npm run prompts:faltantes\`; el completo es \`${file}\`.`,
    '',
    intro,
    '',
    '| Sección | Faltan | Ya hay |',
    '|---|---|---|',
    ...sections.map((s) => `| ${s.heading.replace(/^## /, '').replace(/ → .*/, '')} | ${s.blocks.length} | ${s.done} |`),
    '',
  ]
  for (const s of sections) {
    if (!s.blocks.length) continue
    out.push(s.heading, '', ...s.blocks.map((b) => b.join('\n').trimEnd() + '\n'))
  }
  const target = `docs/prompts-faltantes-${saga}.md`
  writeFileSync(target, out.join('\n').trimEnd() + '\n')
  console.log(`${target}: faltan ${missing}, hay ${done}`)
}

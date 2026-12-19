// scripts/translate.js — traduce blogPosts.js y news.js a español usando DeepL
// Uso: node scripts/translate.js
import fs from 'fs/promises'
import path from 'path'
import 'dotenv/config'

const DEEPL_API_KEY = process.env.DEEPL_API_KEY
if (!DEEPL_API_KEY) {
  console.error('❌ Falta DEEPL_API_KEY en .env')
  process.exit(1)
}

const DEEPL_URL = 'https://api-free.deepl.com/v2/translate'

// Traduce un texto de inglés a español con DeepL
async function translate(text) {
  const response = await fetch(DEEPL_URL, {
    method: 'POST',
    headers: {
      Authorization: `DeepL-Auth-Key ${DEEPL_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      text: [text],
      target_lang: 'ES',
      source_lang: 'EN',
    }),
  })
  if (!response.ok) {
    throw new Error(`DeepL error: ${response.status} ${await response.text()}`)
  }
  const data = await response.json()
  return data.translations[0].text
}

// Traduce un array de párrafos
async function translateArray(paragraphs) {
  const results = []
  for (const p of paragraphs) {
    results.push(await translate(p))
  }
  return results
}

// Traduce un objeto de post (blog o news)
async function translatePost(post) {
  const translated = { ...post }
  if (post.title) translated.title = await translate(post.title)
  if (post.excerpt) translated.excerpt = await translate(post.excerpt)
  if (post.text) translated.text = await translate(post.text)
  if (post.content) translated.content = await translateArray(post.content)
  return translated
}

// Importa un archivo de datos y traduce todos los posts
async function translateFile(inputPath, outputPath, exportName) {
  const module = await import(path.resolve(inputPath))
  const data = module[exportName]
  const translated = []
  for (const item of data) {
    console.log(`  Traduciendo: ${item.title || item.id}`)
    translated.push(await translatePost(item))
  }
  const output = `// ${outputPath} — generado automáticamente por scripts/translate.js
// No editar a mano: corré el script para actualizar las traducciones.
export const ${exportName}_ES = ${JSON.stringify(translated, null, 2)}
`
  await fs.writeFile(path.resolve(outputPath), output, 'utf8')
  console.log(`✅ ${outputPath} generado`)
}

// Ejecutar
async function main() {
  console.log('🌐 Traduciendo blogPosts...')
  await translateFile(
    'src/data/blogPosts.js',
    'src/data/blogPosts.es.js',
    'BLOG_POSTS',
  )
  console.log('🌐 Traduciendo news...')
  await translateFile('src/data/news.js', 'src/data/news.es.js', 'NEWS')
  console.log('✅ Traducción completa')
}

main().catch((err) => {
  console.error('❌ Error:', err)
  process.exit(1)
})

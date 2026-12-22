/* eslint-env node */
// scripts/translate.js — traduce blogPosts.js y news.js a español usando DeepL
// Uso: node scripts/translate.js
import fs from 'fs/promises'
import path from 'path'
import crypto from 'crypto'
import 'dotenv/config'

const DEEPL_API_KEY = process.env.DEEPL_API_KEY
if (!DEEPL_API_KEY) {
  console.error('❌ Falta DEEPL_API_KEY en .env')
  process.exit(1)
}

const DEEPL_URL = 'https://api-free.deepl.com/v2/translate'
const CACHE_PATH = 'scripts/translations-cache.json'

// 🔐 Hash SHA-256 del texto original (para identificar la traducción)
function hashText(text) {
  return crypto.createHash('sha256').update(text).digest('hex')
}

// Leer el caché (si no existe, devuelve {})
async function loadCache() {
  try {
    const content = await fs.readFile(path.resolve(CACHE_PATH), 'utf8')
    return JSON.parse(content)
  } catch {
    return {}
  }
}

// Guardar el caché
async function saveCache(cache) {
  await fs.writeFile(
    path.resolve(CACHE_PATH),
    JSON.stringify(cache, null, 2),
    'utf8',
  )
}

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

// Traduce un texto usando el caché si existe, o DeepL si no
async function translateWithCache(text, cache) {
  const hash = hashText(text)
  if (cache[hash]) {
    console.log(
      `  ♻️  Usando traducción en caché para: "${text.slice(0, 40)}..."`,
    )
    return cache[hash]
  }
  console.log(`  🌐 Traduciendo con DeepL: "${text.slice(0, 40)}..."`)
  const translation = await translate(text)
  cache[hash] = translation
  return translation
}

// Traduce un array de párrafos
async function translateArray(paragraphs, cache) {
  const results = []
  for (const p of paragraphs) {
    results.push(await translateWithCache(p, cache))
  }
  return results
}

// Traduce un objeto de post (blog o news) usando caché
async function translatePost(post, cache) {
  const translated = { ...post }
  if (post.title) translated.title = await translateWithCache(post.title, cache)
  if (post.excerpt)
    translated.excerpt = await translateWithCache(post.excerpt, cache)
  if (post.text) translated.text = await translateWithCache(post.text, cache)
  if (post.content)
    translated.content = await translateArray(post.content, cache)
  return translated
}

// Importa un archivo de datos y traduce todos los posts
async function translateFile(inputPath, outputPath, exportName, cache) {
  const module = await import(path.resolve(inputPath))
  const data = module[exportName]

  // 🔑 Leer el .es.js existente (si existe) para respetar ediciones manuales
  let existingTranslations = {}
  try {
    const existingModule = await import(path.resolve(outputPath))
    const existingData = existingModule[`${exportName}_ES`] || []
    existingData.forEach((item, i) => {
      // Guardar las traducciones existentes por índice (o por id)
      existingTranslations[item.id || i] = item
    })
  } catch {
    // Si no existe, no hay ediciones manuales
  }

  const translated = []
  for (const item of data) {
    console.log(`  Traduciendo: ${item.title || item.id}`)
    const translatedItem = await translatePost(item, cache)

    // 🔑 Si hay una edición manual en el .es.js existente, respetarla
    const existing = existingTranslations[item.id || translated.length]
    if (existing) {
      for (const key of ['title', 'excerpt', 'text', 'content']) {
        if (existing[key] && existing[key] !== translatedItem[key]) {
          // Actualizar el caché con la edición manual
          const originalText = item[key]
          if (typeof originalText === 'string') {
            cache[hashText(originalText)] = existing[key]
          } else if (Array.isArray(originalText)) {
            originalText.forEach((p, i) => {
              if (
                existing[key][i] &&
                existing[key][i] !== translatedItem[key][i]
              ) {
                cache[hashText(p)] = existing[key][i]
              }
            })
          }
          translatedItem[key] = existing[key]
        }
      }
    }

    translated.push(translatedItem)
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
  const cache = await loadCache()

  console.log('🌐 Traduciendo blogPosts...')
  await translateFile(
    'src/data/blogPosts.js',
    'src/data/blogPosts.es.js',
    'BLOG_POSTS',
    cache,
  )

  console.log('🌐 Traduciendo news...')
  await translateFile('src/data/news.js', 'src/data/news.es.js', 'NEWS', cache)

  await saveCache(cache)
  console.log('✅ Traducción completa (caché actualizado)')
}

main().catch((err) => {
  console.error('❌ Error:', err)
  process.exit(1)
})

import { execSync } from 'child_process'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

const repo = process.argv[2] || 'Tam_ly_test1'
const basePath = `/${repo}/`

console.log(`Building for GitHub Pages: ${basePath}`)

execSync('npm run build', {
  cwd: root,
  stdio: 'inherit',
  env: { ...process.env, VITE_BASE_PATH: basePath },
})

const distDir = path.join(root, 'dist')
const docsDir = path.join(root, 'docs')

function copyRecursive(src, dest) {
  fs.mkdirSync(dest, { recursive: true })
  for (const name of fs.readdirSync(src)) {
    const from = path.join(src, name)
    const to = path.join(dest, name)
    if (fs.statSync(from).isDirectory()) copyRecursive(from, to)
    else fs.copyFileSync(from, to)
  }
}

if (fs.existsSync(docsDir)) {
  for (const name of fs.readdirSync(docsDir)) {
    const target = path.join(docsDir, name)
    fs.rmSync(target, { recursive: true, force: true })
  }
} else {
  fs.mkdirSync(docsDir)
}

copyRecursive(distDir, docsDir)
fs.writeFileSync(path.join(docsDir, '.nojekyll'), '')

const indexHtml = fs.readFileSync(path.join(docsDir, 'index.html'), 'utf8')
if (!indexHtml.includes(`/${repo}/assets/`)) {
  console.error('ERROR: index.html không có base path đúng. Kiểm tra tên repo.')
  process.exit(1)
}

console.log('\nOK! Folder docs/ sẵn sàng deploy.')
console.log('Up folder docs/ lên GitHub, rồi Settings → Pages → /docs')

import { spawn } from 'node:child_process'
const url = process.env.NUXT_PUBLIC_CATALOG_URL || 'http://localhost:3001'
const alive = async () =>
  fetch(url + '/health')
    .then((r) => r.ok)
    .catch(() => false)
let api
try {
  if (!(await alive())) {
    api = spawn(process.execPath, ['--import', 'tsx', 'server-api/index.ts'], { stdio: 'inherit' })
    for (let i = 0; i < 50 && !(await alive()); i++) await new Promise((r) => setTimeout(r, 200))
    if (!(await alive())) throw Error('Katalog başlatılamadı')
  }
  const job = spawn(process.execPath, ['node_modules/nuxt/bin/nuxt.mjs',process.argv[2]], { stdio: 'inherit' })
  process.exitCode = await new Promise((resolve) => job.on('exit', (code) => resolve(code ?? 1)))
} finally {
  api?.kill()
}

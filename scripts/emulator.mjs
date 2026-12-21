// Runs only against the local Auth emulator. No production credentials.
import { spawn } from 'node:child_process'
const endpoint = 'http://127.0.0.1:9099'
const email = 'demo@konak.test'
const result = await fetch(
  endpoint + '/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo-konak',
  {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email, password: 'Konak123!', returnSecureToken: true })
  }
)
if (!result.ok && (await result.json()).error?.message !== 'EMAIL_EXISTS')
  throw Error('Test hesabı oluşturulamadı')
const command = process.platform === 'win32' ? 'npm.cmd' : 'npm'
const child = spawn(command, ['run', 'demo'], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
  env: { ...process.env, NUXT_PUBLIC_AUTH_MODE: 'emulator' }
})
child.on('exit', (code) => (process.exitCode = code ?? 1))

// Use two new emulator accounts, never production endpoints.
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
const base = 'http://127.0.0.1:8080/v1/projects/demo-konak/databases/(default)/documents'
async function register() {
  const response = await fetch(
    'http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo-konak',
    {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        email: randomUUID() + '@konak.test',
        password: randomUUID(),
        returnSecureToken: true
      })
    }
  )
  assert.equal(response.status, 200)
  return response.json()
}
const [a, b] = await Promise.all([register(), register()])
for (const collection of ['users', 'favorites', 'carts', 'orders', 'addresses', 'reviews']) {
  const path = base + '/' + collection + '/' + a.localId
  const read = (token) => fetch(path, { headers: { Authorization: 'Bearer ' + token } })
  const write = (token) =>
    fetch(path, {
      method: 'PATCH',
      headers: { Authorization: 'Bearer ' + token, 'content-type': 'application/json' },
      body: JSON.stringify({ fields: { value: { stringValue: 'test' } } })
    })
  assert.equal((await write(a.idToken)).status, 200)
  assert.equal((await read(a.idToken)).status, 200)
  assert.equal((await read(b.idToken)).status, 403)
  assert.equal((await write(b.idToken)).status, 403)
  assert.equal((await fetch(path)).status, 403)
  console.log(collection + ' ✓')
}

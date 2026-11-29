// Ayudas para las pruebas contra los emuladores de Firebase.
//
// El emulador de Authentication no soporta la doble autenticación TOTP (solo
// SMS), así que ninguna cuenta de prueba puede tener el segundo factor. Por eso:
//  - Las pruebas funcionales (probarSprint3, probarMejoras) cargan las reglas
//    reales SIN la exigencia del segundo factor (conSegundoFactor() = true).
//    Todo lo demás, incluida la verificación del correo, se prueba tal cual.
//  - La exigencia del segundo factor se prueba aparte, con las reglas reales y
//    sesiones simuladas, en scripts/probarSeguridad.js.
import { readFileSync } from 'node:fs'

const PROYECTO = 'turismo-e0465'
const RAIZ = new URL('../', import.meta.url)

export function leerReglas() {
  return readFileSync(new URL('firestore.rules', RAIZ), 'utf8')
}

export async function cargarReglasSinSegundoFactor() {
  const reglas = leerReglas()
  const patron = /(function conSegundoFactor\(\) \{\s*)return [^;]+;/
  if (!patron.test(reglas)) throw new Error('No se encontró conSegundoFactor() en firestore.rules')
  const sinTotp = reglas.replace(patron, '$1return true;')
  const respuesta = await fetch(`http://127.0.0.1:8080/emulator/v1/projects/${PROYECTO}:securityRules`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ rules: { files: [{ name: 'firestore.rules', content: sinTotp }] } }),
  })
  if (!respuesta.ok) throw new Error(`El emulador no aceptó las reglas: ${respuesta.status} ${await respuesta.text()}`)
}

// Equivale a abrir el enlace del correo de verificación. Después renueva el
// token para que las reglas vean email_verified = true.
export async function marcarCorreoVerificado(usuario) {
  const respuesta = await fetch(`http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/projects/${PROYECTO}/accounts:update`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer owner' },
    body: JSON.stringify({ localId: usuario.uid, emailVerified: true }),
  })
  if (!respuesta.ok) throw new Error(`No se pudo verificar el correo en el emulador: ${respuesta.status}`)
  await usuario.reload()
  await usuario.getIdToken(true)
}

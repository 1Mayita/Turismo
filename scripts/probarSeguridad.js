// Prueba de las reglas de seguridad de las cuentas (firestore.rules) contra el
// emulador de Firestore, con las reglas REALES:
//  - Correo verificado para publicar reseñas, reportes y viajes compartidos.
//  - Administración solo con correo verificado + inicio de sesión con TOTP.
//
// El emulador de Authentication no permite inscribir TOTP, así que aquí las
// sesiones se simulan con @firebase/rules-unit-testing: se le da a cada
// persona de prueba el mismo token que Firebase le daría en la vida real
// (email_verified, firebase.sign_in_second_factor = 'totp').
//
//   1. npm run emuladores            (en otra terminal)
//   2. npm run probar:seguridad
import process from 'node:process'
import { assertFails, assertSucceeds, initializeTestEnvironment } from '@firebase/rules-unit-testing'
import { collection, doc, getDoc, getDocs, setDoc, setLogLevel, updateDoc } from 'firebase/firestore'
import { leerReglas } from './emuladorSeguridad.js'

// Los rechazos son esperados: no hace falta que Firestore los imprima.
setLogLevel('silent')

const entorno = await initializeTestEnvironment({
  projectId: 'turismo-e0465',
  firestore: { rules: leerReglas(), host: '127.0.0.1', port: 8080 },
})
await entorno.clearFirestore()

const ADMIN = 'admin.seguro@rutas.test'
const conTotp = { sign_in_provider: 'password', sign_in_second_factor: 'totp' }
const sinTotp = { sign_in_provider: 'password' }

// Personas de prueba (mismo token que daría Firebase Authentication).
const personas = {
  turistaSinVerificar: entorno.authenticatedContext('t1', { email: 'nueva@rutas.test', email_verified: false, firebase: sinTotp }),
  turistaVerificada: entorno.authenticatedContext('t2', { email: 'ana@rutas.test', email_verified: true, firebase: sinTotp }),
  adminSinTotp: entorno.authenticatedContext('a1', { email: ADMIN, email_verified: true, firebase: sinTotp }),
  adminConTotp: entorno.authenticatedContext('a1', { email: ADMIN, email_verified: true, firebase: conTotp }),
  adminConTotpSinVerificar: entorno.authenticatedContext('a1', { email: ADMIN, email_verified: false, firebase: conTotp }),
  noAdminConTotp: entorno.authenticatedContext('t3', { email: 'otra@rutas.test', email_verified: true, firebase: conTotp }),
  sinSesion: entorno.unauthenticatedContext(),
}

// Datos de partida, escritos sin reglas (como desde la consola de Firebase).
await entorno.withSecurityRulesDisabled(async (contexto) => {
  const db = contexto.firestore()
  await setDoc(doc(db, 'administradores', ADMIN), { email: ADMIN, nombre: 'Admin Seguro' })
  await setDoc(doc(db, 'destinos', 'salar-de-uyuni'), { nombre: 'Salar de Uyuni' })
  await setDoc(doc(db, 'usuarios', 't2'), { nombre: 'Ana', activo: true })
  await setDoc(doc(db, 'visitas', 'v1'), { id_destino: 'salar-de-uyuni', id_usuario: null })
  await setDoc(doc(db, 'reportes', 't2_destino_salar-de-uyuni'), {
    id_usuario: 't2', tipo_elemento: 'destino', id_elemento: 'salar-de-uyuni', motivo: 'otro', descripcion: '', estado: 'pendiente',
  })
})

let pruebas = 0
let fallas = 0
async function comprobar(descripcion, promesa, debePermitirse) {
  pruebas += 1
  try {
    await (debePermitirse ? assertSucceeds(promesa) : assertFails(promesa))
    console.log(`  ✓ ${descripcion}`)
  } catch (error) {
    fallas += 1
    console.log(`  ✗ ${descripcion} — ${error.message.split('\n')[0]}`)
  }
}
const permitido = (descripcion, promesa) => comprobar(`${descripcion} → permitido`, promesa, true)
const rechazado = (descripcion, promesa) => comprobar(`${descripcion} → rechazado`, promesa, false)

const db = (persona) => personas[persona].firestore()
const resena = (uid) => ({ id_usuario: uid, id_destino: 'salar-de-uyuni', calificacion: 5, comentario: 'Hermoso', estado: 'publicada' })
const reporte = (uid) => ({ id_usuario: uid, tipo_elemento: 'destino', id_elemento: 'laguna-colorada', motivo: 'incorrecto', descripcion: '', estado: 'pendiente' })
const compartido = (uid) => ({ id_usuario: uid, nombre: 'Viaje al sur', paradas: [] })
const TOKEN = 'a'.repeat(32)

console.log('\n1. Correo sin verificar')
await rechazado('publicar una reseña', setDoc(doc(db('turistaSinVerificar'), 'reseñas', 'r1'), resena('t1')))
await rechazado('enviar un reporte', setDoc(doc(db('turistaSinVerificar'), 'reportes', 't1_destino_laguna-colorada'), reporte('t1')))
await rechazado('crear un enlace público de su viaje', setDoc(doc(db('turistaSinVerificar'), 'viajes_compartidos', TOKEN), compartido('t1')))
// Lo privado no se frena: guardar favoritos y armar viajes sigue igual.
await permitido('guardar un favorito (dato privado)', setDoc(doc(db('turistaSinVerificar'), 'favoritos', 't1_salar-de-uyuni'), { id_usuario: 't1', id_destino: 'salar-de-uyuni' }))
await permitido('crear un viaje privado', setDoc(doc(db('turistaSinVerificar'), 'viajes', 'v-t1'), { id_usuario: 't1', nombre: 'Mi viaje', paradas: [] }))

console.log('\n2. Correo verificado')
await permitido('publicar una reseña', setDoc(doc(db('turistaVerificada'), 'reseñas', 'r2'), resena('t2')))
await permitido('enviar un reporte', setDoc(doc(db('turistaVerificada'), 'reportes', 't2_destino_laguna-colorada'), reporte('t2')))
await permitido('crear un enlace público de su viaje', setDoc(doc(db('turistaVerificada'), 'viajes_compartidos', 'b'.repeat(32)), compartido('t2')))
await rechazado('editar el catálogo (no es administradora)', updateDoc(doc(db('turistaVerificada'), 'destinos', 'salar-de-uyuni'), { nombre: 'X' }))

console.log('\n3. Administrador que entró SIN el código TOTP')
await permitido('consultar si su correo es de administrador (para que la app le pida el código)', getDoc(doc(db('adminSinTotp'), 'administradores', ADMIN)))
await rechazado('editar un destino', updateDoc(doc(db('adminSinTotp'), 'destinos', 'salar-de-uyuni'), { nombre: 'Salar' }))
await rechazado('listar los usuarios', getDocs(collection(db('adminSinTotp'), 'usuarios')))
await rechazado('leer las visitas', getDocs(collection(db('adminSinTotp'), 'visitas')))
await rechazado('cambiar el estado de un reporte', updateDoc(doc(db('adminSinTotp'), 'reportes', 't2_destino_salar-de-uyuni'), { estado: 'resuelto' }))

console.log('\n4. Administrador que entró CON el código TOTP')
await permitido('editar un destino', updateDoc(doc(db('adminConTotp'), 'destinos', 'salar-de-uyuni'), { nombre: 'Salar de Uyuni (editado)' }))
await permitido('listar los usuarios', getDocs(collection(db('adminConTotp'), 'usuarios')))
await permitido('leer las visitas', getDocs(collection(db('adminConTotp'), 'visitas')))
await permitido('cambiar el estado de un reporte', updateDoc(doc(db('adminConTotp'), 'reportes', 't2_destino_salar-de-uyuni'), { estado: 'resuelto' }))

console.log('\n5. Casos que no deben colarse')
await rechazado('administrador con TOTP pero correo sin verificar edita un destino', updateDoc(doc(db('adminConTotpSinVerificar'), 'destinos', 'salar-de-uyuni'), { nombre: 'X' }))
await rechazado('persona con TOTP que no está en "administradores" edita un destino', updateDoc(doc(db('noAdminConTotp'), 'destinos', 'salar-de-uyuni'), { nombre: 'X' }))
await rechazado('sin sesión edita un destino', updateDoc(doc(db('sinSesion'), 'destinos', 'salar-de-uyuni'), { nombre: 'X' }))
await permitido('sin sesión lee el catálogo público', getDoc(doc(db('sinSesion'), 'destinos', 'salar-de-uyuni')))

await entorno.cleanup()
console.log(`\n${pruebas - fallas} de ${pruebas} comprobaciones correctas.`)
process.exit(fallas === 0 ? 0 : 1)

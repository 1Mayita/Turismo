// Activa la doble autenticación TOTP (app autenticadora) en el proyecto REAL
// de Firebase. Se corre UNA sola vez. La consola de Firebase no tiene un botón
// para TOTP (solo para SMS): se activa con el Admin SDK, como indica la
// documentación de Firebase.
//
// Antes de correrlo:
//  1. Consola de Firebase > Authentication > Configuración: actualizar a
//     "Firebase Authentication with Identity Platform".
//  2. Consola de Firebase > Configuración del proyecto > Cuentas de servicio >
//     "Generar nueva clave privada". Guarda el archivo .json FUERA del proyecto
//     (es una contraseña maestra: nunca se sube a GitHub).
//
// Uso:
//   npm run activar:totp -- "C:\ruta\a\la\clave.json"
import process from 'node:process'
import { cert, initializeApp } from 'firebase-admin/app'
import { getAuth } from 'firebase-admin/auth'
import { readFileSync } from 'node:fs'

const rutaClave = process.argv[2] || process.env.GOOGLE_APPLICATION_CREDENTIALS
if (!rutaClave) {
  console.error('Falta la ruta de la clave de la cuenta de servicio.\nUso: npm run activar:totp -- "C:\\ruta\\a\\la\\clave.json"')
  process.exit(1)
}

const clave = JSON.parse(readFileSync(rutaClave, 'utf8'))
initializeApp({ credential: cert(clave) })

try {
  const configuracion = await getAuth().projectConfigManager().updateProjectConfig({
    multiFactorConfig: {
      providerConfigs: [{
        state: 'ENABLED',
        // Acepta el código anterior y el siguiente (±30 s por cada uno) por si
        // el reloj del celular está un poco adelantado o atrasado.
        totpProviderConfig: { adjacentIntervals: 1 },
      }],
    },
  })
  const totp = configuracion.multiFactorConfig?.providerConfigs?.find((proveedor) => proveedor.totpProviderConfig)
  console.log(`Listo: la doble autenticación TOTP está ${totp?.state === 'ENABLED' ? 'ACTIVADA' : 'en estado ' + totp?.state} en el proyecto ${clave.project_id}.`)
  console.log('Los administradores la configuran solos la próxima vez que entren al panel.')
} catch (error) {
  console.error('No se pudo activar TOTP:', error.code || '', error.message)
  if (String(error.message).includes('Identity Platform') || error.code === 'auth/project-not-found') {
    console.error('¿Ya actualizaste a "Firebase Authentication with Identity Platform" en la consola? (paso 1)')
  }
  process.exit(1)
}

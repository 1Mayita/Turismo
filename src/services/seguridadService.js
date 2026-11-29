import {
  EmailAuthProvider,
  TotpMultiFactorGenerator,
  multiFactor,
  reauthenticateWithCredential,
  sendEmailVerification,
} from 'firebase/auth'

// Seguridad de las cuentas:
//  1. Verificación de correo: Firebase envía un enlace al registrarse. Las
//     reglas de Firestore exigen el correo verificado para publicar contenido
//     que ven otras personas (reseñas, reportes, viajes compartidos).
//  2. Doble autenticación (TOTP) solo para administradores: un código de 6
//     dígitos de una app como Google Authenticator. Las reglas exigen que el
//     inicio de sesión del administrador haya usado ese segundo factor.

export const NOMBRE_EN_LA_APP_AUTENTICADORA = 'Kuntur'

export function enviarVerificacionDeCorreo(usuario) {
  return sendEmailVerification(usuario)
}

// Vuelve a leer el usuario desde Firebase (por si verificó el correo en otra
// pestaña) y pide un token nuevo: las reglas leen "email_verified" del token,
// así que sin esto Firestore seguiría viendo el correo como no verificado.
export async function actualizarUsuario(usuario) {
  await usuario.reload()
  await usuario.getIdToken(true)
  return usuario
}

// true si el inicio de sesión actual usó el segundo factor TOTP. Es el mismo
// dato que revisan las reglas (request.auth.token.firebase.sign_in_second_factor).
export async function sesionConTotp(usuario) {
  if (!usuario) return false
  const resultado = await usuario.getIdTokenResult()
  return resultado.claims.firebase?.sign_in_second_factor === TotpMultiFactorGenerator.FACTOR_ID
}

export function tieneTotpInscrito(usuario) {
  return Boolean(usuario) && multiFactor(usuario).enrolledFactors.some((factor) => factor.factorId === TotpMultiFactorGenerator.FACTOR_ID)
}

// Firebase pide un inicio de sesión reciente para inscribir un segundo factor.
export function confirmarContrasena(usuario, contrasena) {
  return reauthenticateWithCredential(usuario, EmailAuthProvider.credential(usuario.email, contrasena))
}

// Paso 1 de la inscripción: crea la clave secreta y el enlace otpauth:// que
// se muestra como código QR para escanear con la app autenticadora.
export async function crearSecretoTotp(usuario) {
  const sesion = await multiFactor(usuario).getSession()
  const secreto = await TotpMultiFactorGenerator.generateSecret(sesion)
  return { secreto, enlaceQr: secreto.generateQrCodeUrl(usuario.email, NOMBRE_EN_LA_APP_AUTENTICADORA) }
}

// Paso 2: el código que muestra la app confirma que quedó bien configurada.
export async function inscribirTotp(usuario, secreto, codigo) {
  const confirmacion = TotpMultiFactorGenerator.assertionForEnrollment(secreto, codigo)
  await multiFactor(usuario).enroll(confirmacion, 'App autenticadora')
}

// Inicio de sesión de una cuenta con TOTP: después de la contraseña, Firebase
// devuelve un "resolver" que se completa con el código de 6 dígitos.
export function completarInicioConTotp(resolver, codigo) {
  const factor = resolver.hints.find((pista) => pista.factorId === TotpMultiFactorGenerator.FACTOR_ID)
  if (!factor) throw Object.assign(new Error('La cuenta no tiene una app autenticadora configurada.'), { code: 'auth/sin-totp' })
  return resolver.resolveSignIn(TotpMultiFactorGenerator.assertionForSignIn(factor.uid, codigo))
}

export function codigoTotpValido(codigo) {
  return /^\d{6}$/.test(codigo)
}

export function mensajeDeErrorSeguridad(error) {
  switch (error?.code) {
    case 'auth/invalid-verification-code':
    case 'auth/invalid-totp-code':
      return 'El código no es correcto o ya venció. Escribe el código que muestra ahora tu app.'
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'La contraseña no es correcta.'
    case 'auth/too-many-requests':
      return 'Demasiados intentos. Espera unos minutos e inténtalo de nuevo.'
    case 'auth/requires-recent-login':
      return 'Por seguridad, confirma de nuevo tu contraseña.'
    case 'auth/unverified-email':
      return 'Primero verifica tu correo electrónico.'
    case 'auth/operation-not-allowed':
    case 'auth/invalid-argument':
      return 'La doble autenticación todavía no está activada en el proyecto de Firebase. Avisa a quien administra Firebase.'
    case 'auth/network-request-failed':
      return 'No hay conexión con Firebase. Revisa tu internet e inténtalo de nuevo.'
    default:
      return error?.message && !error.code?.startsWith('auth/') ? error.message : 'No se pudo completar la acción. Inténtalo de nuevo.'
  }
}

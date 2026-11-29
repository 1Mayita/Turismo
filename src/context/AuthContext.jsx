import { useCallback, useEffect, useRef, useState } from 'react'
import { onIdTokenChanged } from 'firebase/auth'
import { auth } from '../services/firebase.js'
import { esCorreoAdministrador } from '../services/adminService.js'
import { actualizarUsuario, sesionConTotp } from '../services/seguridadService.js'
import { AuthContext } from './authContext.js'

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null)
  // null = todavía se está comprobando si el usuario es administrador.
  const [esAdmin, setEsAdmin] = useState(false)
  const [cargando, setCargando] = useState(true)
  // Datos del token que también miran las reglas de Firestore.
  const [correoVerificado, setCorreoVerificado] = useState(false)
  const [sesionSegura, setSesionSegura] = useState(null)
  const uidRevisado = useRef(null)

  useEffect(() => {
    // onIdTokenChanged (y no solo onAuthStateChanged) avisa también cuando el
    // token se renueva: así se nota al momento si verificó el correo o si
    // entró con su código TOTP.
    const cancelarSuscripcion = onIdTokenChanged(auth, (usuarioActual) => {
      setUsuario(usuarioActual)
      setCorreoVerificado(Boolean(usuarioActual?.emailVerified))
      // No bloqueamos el render de la app esperando esto: la mayoría de las
      // páginas no necesitan saber si el usuario es admin para mostrarse.
      setCargando(false)

      if (!usuarioActual) {
        uidRevisado.current = null
        setEsAdmin(false)
        setSesionSegura(false)
        return
      }

      // El rol solo se consulta cuando cambia la persona, no en cada renovación del token.
      const esOtraPersona = uidRevisado.current !== usuarioActual.uid
      // null = todavía no se sabe (RutaAdmin espera en vez de pedir el código).
      if (esOtraPersona) setSesionSegura(null)
      sesionConTotp(usuarioActual).then(setSesionSegura).catch(() => setSesionSegura(false))

      if (esOtraPersona) {
        uidRevisado.current = usuarioActual.uid
        setEsAdmin(null)
        esCorreoAdministrador(usuarioActual.email)
          .then(setEsAdmin)
          .catch(() => setEsAdmin(false))
      }
    })

    return cancelarSuscripcion
  }, [])

  // Para "Ya verifiqué mi correo": relee el usuario y renueva el token.
  const recargarUsuario = useCallback(async () => {
    if (!auth.currentUser) return false
    await actualizarUsuario(auth.currentUser)
    setCorreoVerificado(auth.currentUser.emailVerified)
    return auth.currentUser.emailVerified
  }, [])

  return (
    <AuthContext.Provider value={{ usuario, esAdmin, cargando, correoVerificado, sesionSegura, recargarUsuario }}>
      {children}
    </AuthContext.Provider>
  )
}

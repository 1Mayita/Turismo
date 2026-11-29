import { useState } from 'react'
import { useAuth } from '../context/useAuth.js'
import { enviarVerificacionDeCorreo, mensajeDeErrorSeguridad } from '../services/seguridadService.js'

// Acciones de los avisos de "verifica tu correo": reenviar el enlace y
// comprobar si ya se verificó (sin tener que cerrar sesión).
export function useVerificacionCorreo() {
  const { usuario, recargarUsuario } = useAuth()
  const [estado, setEstado] = useState({ ocupado: false, mensaje: '', error: '' })

  async function reenviar() {
    setEstado({ ocupado: true, mensaje: '', error: '' })
    try {
      await enviarVerificacionDeCorreo(usuario)
      setEstado({ ocupado: false, mensaje: `Te enviamos un enlace a ${usuario.email}. Revisa también la carpeta de spam.`, error: '' })
    } catch (error) {
      console.error('Error al enviar el correo de verificación:', error)
      setEstado({ ocupado: false, mensaje: '', error: mensajeDeErrorSeguridad(error) })
    }
  }

  async function comprobar() {
    setEstado({ ocupado: true, mensaje: '', error: '' })
    try {
      const verificado = await recargarUsuario()
      setEstado({
        ocupado: false,
        mensaje: verificado ? '¡Listo! Tu correo quedó verificado.' : '',
        error: verificado ? '' : 'Todavía no vemos la verificación. Abre el enlace del correo y vuelve a intentarlo.',
      })
    } catch (error) {
      console.error('Error al comprobar la verificación del correo:', error)
      setEstado({ ocupado: false, mensaje: '', error: mensajeDeErrorSeguridad(error) })
    }
  }

  return { ...estado, reenviar, comprobar }
}

import { useState } from 'react'
import { MailCheck, X } from 'lucide-react'
import { useAuth } from '../context/useAuth.js'
import { useVerificacionCorreo } from '../hooks/useVerificacionCorreo.js'

const CLAVE_OCULTO = 'kuntur:aviso-verificar-oculto'

function leerOculto() {
  try {
    return sessionStorage.getItem(CLAVE_OCULTO) === '1'
  } catch {
    return false
  }
}

function Botones({ verificacion, claro = false }) {
  const base = 'inline-flex min-h-10 items-center rounded-control px-3 text-sm font-bold transition-colors disabled:opacity-60'
  return (
    <>
      <button type="button" onClick={verificacion.comprobar} disabled={verificacion.ocupado} className={`${base} ${claro ? 'bg-white text-noche hover:bg-sal' : 'bg-noche text-white hover:bg-noche/90'}`}>
        Ya lo verifiqué
      </button>
      <button type="button" onClick={verificacion.reenviar} disabled={verificacion.ocupado} className={`${base} underline ${claro ? 'text-white hover:bg-white/10' : 'text-cielo-700 hover:bg-sal-2'}`}>
        Reenviar el correo
      </button>
    </>
  )
}

// Barra bajo la navegación para quien todavía no verificó su correo. Se puede
// cerrar (vuelve a aparecer en la próxima visita).
export function BarraVerificarCorreo() {
  const { usuario, correoVerificado } = useAuth()
  const verificacion = useVerificacionCorreo()
  const [oculto, setOculto] = useState(leerOculto)

  if (!usuario || correoVerificado || oculto) return null

  function ocultar() {
    setOculto(true)
    try {
      sessionStorage.setItem(CLAVE_OCULTO, '1')
    } catch {
      // Sin almacenamiento: se oculta solo en esta página.
    }
  }

  return (
    <div className="border-t border-white/10 bg-[#1b3448] text-white" role="region" aria-label="Verificación del correo">
      <div className="contenedor flex max-w-[1440px] flex-wrap items-center gap-x-4 gap-y-2 py-2.5">
        <p className="flex min-w-0 flex-1 items-center gap-2 text-sm">
          <MailCheck aria-hidden="true" size={18} className="shrink-0 text-atardecer" />
          <span>
            <span className="font-bold">Verifica tu correo</span> para publicar reseñas, reportar problemas y compartir viajes.
          </span>
        </p>
        <div className="flex flex-wrap items-center gap-1">
          <Botones verificacion={verificacion} claro />
          <button type="button" onClick={ocultar} aria-label="Ocultar este aviso" className="flex h-10 w-10 items-center justify-center rounded-control text-white/80 hover:bg-white/10 hover:text-white">
            <X aria-hidden="true" size={18} />
          </button>
        </div>
        {(verificacion.mensaje || verificacion.error) && (
          <p className="w-full text-sm text-white/90" role="status">{verificacion.mensaje || verificacion.error}</p>
        )}
      </div>
    </div>
  )
}

// Aviso dentro de una sección cuya acción pide el correo verificado (ej. "para
// publicar tu reseña"). Solo se muestra si hay sesión y falta verificar.
export function AvisoCorreoSinVerificar({ accion, className = '' }) {
  const { usuario, correoVerificado } = useAuth()
  const verificacion = useVerificacionCorreo()
  if (!usuario || correoVerificado) return null

  return (
    <div className={`rounded-control border border-borde bg-cielo/50 px-4 py-3 ${className}`} role="status">
      <p className="flex items-start gap-2 text-sm text-noche">
        <MailCheck aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-cielo-700" />
        <span>
          <span className="font-bold">Verifica tu correo {accion}.</span> Te enviamos un enlace a {usuario.email} cuando creaste tu cuenta.
        </span>
      </p>
      <div className="mt-2 flex flex-wrap gap-1 pl-6">
        <Botones verificacion={verificacion} />
      </div>
      {(verificacion.mensaje || verificacion.error) && (
        <p className={`mt-2 pl-6 text-sm ${verificacion.error ? 'font-semibold text-red-700' : 'text-noche'}`}>{verificacion.mensaje || verificacion.error}</p>
      )}
    </div>
  )
}

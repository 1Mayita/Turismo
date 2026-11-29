import { useEffect, useState } from 'react'
import { signOut } from 'firebase/auth'
import { useLocation, useNavigate } from 'react-router-dom'
import QRCode from 'qrcode'
import { KeyRound, LogIn, ShieldCheck, Smartphone } from 'lucide-react'
import Navbar from '../Navbar.jsx'
import { AvisoCorreoSinVerificar } from '../VerificarCorreo.jsx'
import { useAuth } from '../../context/useAuth.js'
import { auth } from '../../services/firebase.js'
import {
  codigoTotpValido,
  confirmarContrasena,
  crearSecretoTotp,
  inscribirTotp,
  mensajeDeErrorSeguridad,
  sesionConTotp,
  tieneTotpInscrito,
} from '../../services/seguridadService.js'

const CLASE_CAMPO = 'mt-2 block w-full min-h-11 rounded-lg border border-panel-borde bg-white px-4 py-2.5 text-base text-panel-texto outline-none transition focus:border-panel-azul focus:ring-3 focus:ring-panel-azul/20'
const CLASE_PRINCIPAL = 'inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg boton-principal px-4 text-sm font-bold disabled:opacity-60'

function Tarjeta({ icono: Icono, titulo, children }) {
  return (
    <section className="rounded-xl border border-panel-borde bg-panel-superficie p-6 shadow-sm sm:p-8">
      <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-panel-azul-suave text-panel-azul" aria-hidden="true">
        <Icono size={24} />
      </span>
      <h1 className="text-2xl font-bold text-panel-texto">{titulo}</h1>
      {children}
    </section>
  )
}

function Error({ texto }) {
  return texto ? <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-700" role="alert">{texto}</p> : null
}

// Pantalla que ve un administrador cuya sesión no usó el segundo factor:
// las reglas de Firestore no le dejan administrar nada hasta completarla.
//  1. Correo sin verificar → verificarlo (Firebase lo exige para inscribir TOTP).
//  2. Ya tiene TOTP pero entró sin el código → volver a entrar con el código.
//  3. No tiene TOTP → confirmar contraseña, escanear el QR y escribir el código.
function ProtegerCuentaAdmin() {
  const { usuario, correoVerificado } = useAuth()
  const navegar = useNavigate()
  const { pathname } = useLocation()
  const [paso, setPaso] = useState('contrasena')
  const [contrasena, setContrasena] = useState('')
  const [codigo, setCodigo] = useState('')
  const [secreto, setSecreto] = useState(null)
  const [imagenQr, setImagenQr] = useState('')
  const [ocupado, setOcupado] = useState(false)
  const [error, setError] = useState('')

  const yaInscrito = tieneTotpInscrito(usuario)

  useEffect(() => {
    if (!secreto) return
    let activo = true
    QRCode.toDataURL(secreto.enlaceQr, { width: 220, margin: 1, color: { dark: '#0e2233', light: '#ffffff' } })
      .then((url) => activo && setImagenQr(url))
      .catch((errorQr) => console.error('No se pudo dibujar el código QR:', errorQr))
    return () => {
      activo = false
    }
  }, [secreto])

  async function salirYEntrarConCodigo(aviso) {
    await signOut(auth)
    navegar('/login', { replace: true, state: { desde: pathname, aviso } })
  }

  async function empezar(evento) {
    evento.preventDefault()
    setError('')
    if (!contrasena) {
      setError('Escribe tu contraseña.')
      return
    }
    setOcupado(true)
    try {
      await confirmarContrasena(usuario, contrasena)
      setSecreto(await crearSecretoTotp(usuario))
      setContrasena('')
      setPaso('qr')
    } catch (errorFirebase) {
      console.error('Error al preparar la doble autenticación:', errorFirebase)
      setError(mensajeDeErrorSeguridad(errorFirebase))
    } finally {
      setOcupado(false)
    }
  }

  async function activar(evento) {
    evento.preventDefault()
    setError('')
    const limpio = codigo.replace(/\s/g, '')
    if (!codigoTotpValido(limpio)) {
      setError('Escribe los 6 números que muestra la app.')
      return
    }
    setOcupado(true)
    try {
      await inscribirTotp(usuario, secreto.secreto, limpio)
      // Si Firebase ya cuenta esta sesión como protegida, el panel se abre
      // solo (AuthContext ve el token nuevo). Si no, se entra de nuevo con el código.
      await usuario.getIdToken(true)
      if (!(await sesionConTotp(usuario))) {
        await salirYEntrarConCodigo('Doble autenticación activada. Entra de nuevo con tu contraseña y el código de tu app.')
      }
    } catch (errorFirebase) {
      console.error('Error al activar la doble autenticación:', errorFirebase)
      setError(mensajeDeErrorSeguridad(errorFirebase))
    } finally {
      setOcupado(false)
    }
  }

  let contenido
  if (!correoVerificado) {
    contenido = (
      <Tarjeta icono={ShieldCheck} titulo="Protege tu cuenta de administrador">
        <p className="mt-2 text-sm leading-6 text-panel-muted">
          El panel exige doble autenticación. El primer paso es verificar tu correo: Firebase no permite activar el segundo factor sin él.
        </p>
        <AvisoCorreoSinVerificar accion="para continuar" className="mt-5" />
      </Tarjeta>
    )
  } else if (yaInscrito) {
    contenido = (
      <Tarjeta icono={KeyRound} titulo="Entra con tu código">
        <p className="mt-2 text-sm leading-6 text-panel-muted">
          Tu cuenta ya tiene doble autenticación, pero esta sesión se abrió sin el código de tu app. Vuelve a entrar para usar el panel.
        </p>
        <button type="button" onClick={() => salirYEntrarConCodigo('Entra con tu contraseña y el código de tu app autenticadora.')} className={`${CLASE_PRINCIPAL} mt-6`}>
          <LogIn aria-hidden="true" size={18} /> Iniciar sesión con mi código
        </button>
      </Tarjeta>
    )
  } else if (paso === 'contrasena') {
    contenido = (
      <Tarjeta icono={ShieldCheck} titulo="Activa la doble autenticación">
        <p className="mt-2 text-sm leading-6 text-panel-muted">
          Para administrar Kuntur, además de tu contraseña vas a usar un código de 6 dígitos que cambia cada 30 segundos en una app de tu celular
          (Google Authenticator, Microsoft Authenticator o Authy). Así, aunque alguien conozca tu contraseña, no puede entrar al panel.
        </p>
        <form noValidate onSubmit={empezar} className="mt-6">
          <label className="block text-sm font-bold text-panel-texto">
            Confirma tu contraseña
            <input type="password" autoComplete="current-password" value={contrasena} onChange={(evento) => setContrasena(evento.target.value)} className={CLASE_CAMPO} />
          </label>
          <Error texto={error} />
          <button disabled={ocupado} className={`${CLASE_PRINCIPAL} mt-5`}>{ocupado ? 'Preparando...' : 'Continuar'}</button>
        </form>
      </Tarjeta>
    )
  } else {
    contenido = (
      <Tarjeta icono={Smartphone} titulo="Escanea el código con tu app">
        <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm leading-6 text-panel-muted">
          <li>Abre tu app autenticadora y elige agregar una cuenta.</li>
          <li>Escanea este código QR (o escribe la clave a mano).</li>
          <li>Escribe abajo el código de 6 dígitos que aparece para Kuntur.</li>
        </ol>
        <div className="mt-5 flex flex-col items-center gap-3 rounded-lg border border-panel-borde bg-white p-4">
          {imagenQr ? <img src={imagenQr} alt="Código QR para la app autenticadora" width="220" height="220" /> : <div className="h-[220px] w-[220px] animate-pulse rounded bg-panel-fondo" />}
          <p className="text-center text-xs text-panel-muted">
            Clave para escribir a mano:<br />
            <span className="select-all font-mono text-sm font-bold tracking-wider text-panel-texto">{secreto.secreto.secretKey.match(/.{1,4}/g).join(' ')}</span>
          </p>
        </div>
        <form noValidate onSubmit={activar} className="mt-5">
          <label className="block text-sm font-bold text-panel-texto">
            Código de 6 dígitos
            <input
              autoFocus
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={7}
              value={codigo}
              onChange={(evento) => setCodigo(evento.target.value.replace(/[^\d\s]/g, ''))}
              placeholder="123 456"
              className={`${CLASE_CAMPO} text-center text-2xl font-bold tracking-[0.3em]`}
            />
          </label>
          <Error texto={error} />
          <button disabled={ocupado} className={`${CLASE_PRINCIPAL} mt-5`}>{ocupado ? 'Activando...' : 'Activar doble autenticación'}</button>
        </form>
      </Tarjeta>
    )
  }

  return (
    <div className="min-h-screen bg-panel-fondo">
      <Navbar anchoCompleto />
      <main className="mx-auto w-full max-w-lg px-4 py-10 sm:py-16">{contenido}</main>
    </div>
  )
}

export default ProtegerCuentaAdmin

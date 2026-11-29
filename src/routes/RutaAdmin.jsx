import { lazy, Suspense } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth.js'
import PantallaCarga from '../components/PantallaCarga.jsx'

// Solo la descarga un administrador al que le falta el segundo factor.
const ProtegerCuentaAdmin = lazy(() => import('../components/admin/ProtegerCuentaAdmin.jsx'))

// Envuelve las rutas /admin/*: exige sesión iniciada, esAdmin === true y que
// el inicio de sesión haya usado el código TOTP. Lo mismo exigen las reglas
// de Firestore, así que esto es solo la parte visible: sin el segundo factor,
// la base de datos tampoco deja administrar nada.
function RutaAdmin({ children }) {
  const { usuario, esAdmin, sesionSegura } = useAuth()

  if (!usuario) {
    return <Navigate to="/login" replace />
  }

  // Al recargar la página, la comprobación de administrador tarda un momento:
  // se espera en vez de expulsar a quien sí es administrador.
  if (esAdmin === null || (esAdmin && sesionSegura === null)) return <PantallaCarga />
  if (!esAdmin) return <Navigate to="/destinos" replace />

  if (!sesionSegura) {
    return (
      <Suspense fallback={<PantallaCarga />}>
        <ProtegerCuentaAdmin />
      </Suspense>
    )
  }

  return children
}

export default RutaAdmin

// Carga en Firestore el catálogo real: los destinos de datosDeEjemplo.js
// (lugares reales, con fotos e información práctica) más los destinos,
// eventos, restaurantes y alojamientos de scripts/datos/.
//
// Usa la cuenta de servicio de Firebase (nunca la subas al repositorio):
//   GOOGLE_APPLICATION_CREDENTIALS=C:/ruta/clave.json node scripts/cargarCatalogo.js
//   ... node scripts/cargarCatalogo.js --simular   -> solo muestra qué haría
//
// Escribe con "merge" por id fijo: actualiza los documentos de este catálogo y
// no toca los que se crearon desde el panel de administración.
// Además borra los eventos de demostración (inventados) del primer sembrado.
import process from 'node:process'
import { applicationDefault, initializeApp } from 'firebase-admin/app'
import { FieldValue, getFirestore } from 'firebase-admin/firestore'
import {
  actividadesDeEjemplo,
  departamentosDeEjemplo,
  destinosDeEjemplo,
  municipiosDeEjemplo,
  platosDeEjemplo,
  regionesDeEjemplo,
} from '../src/services/datosDeEjemplo.js'
import { actividadesNuevas, destinosNuevos, municipiosNuevos } from './datos/destinosNuevos.js'
import { alojamientosReales, eventosReales, fotosDeAlojamiento, fotosDeRestaurante, restaurantesReales } from './datos/eventosYNegocios.js'

const SIMULAR = process.argv.includes('--simular')
const EVENTOS_DE_DEMOSTRACION = ['feria-gastronomica-cochabamba', 'festival-vino-tarija', 'noche-de-museos-sucre', 'encuentro-danzas-oruro', 'festival-del-lago-copacabana', 'festival-musica-chiquitos', 'ruta-de-la-plata-potosi', 'feria-amazonica-rurrenabaque']

// Copia de un objeto sin las claves indicadas (campos que solo usan estos scripts).
const sin = (objeto, ...claves) => Object.fromEntries(Object.entries(objeto).filter(([clave]) => !claves.includes(clave)))

const municipios = [...municipiosDeEjemplo, ...municipiosNuevos.map((m) => sin(m, 'centro'))]
const nombreDepartamento = (id) => departamentosDeEjemplo.find((d) => d.id === id)?.nombre
const municipio = (id) => {
  const encontrado = municipios.find((m) => m.id === id)
  if (!encontrado) throw new Error(`Municipio desconocido: ${id}`)
  return encontrado
}
const ubicacionDe = (idMunicipio, idRegion) => {
  const m = municipio(idMunicipio)
  const region = regionesDeEjemplo.find((r) => r.id === idRegion)
  return [region?.nombre, m.nombre, nombreDepartamento(m.id_departamento)].filter(Boolean).join(', ')
}

const destinos = [...destinosDeEjemplo, ...destinosNuevos].map((d) => ({
  ...d,
  id_region: d.id_region || '',
  ubicacion: ubicacionDe(d.id_municipio, d.id_region),
}))

const negocio = ({ coordenadas: [latitud, longitud], ...resto }, imagenes) => {
  const datos = sin(resto, 'fotos', 'fotoRespaldo')
  return {
    id_region: '',
    ...datos,
    id_departamento: municipio(datos.id_municipio).id_departamento,
    ubicacion: ubicacionDe(datos.id_municipio, datos.id_region),
    latitud,
    longitud,
    telefono: '',
    facebook: '',
    instagram: '',
    sitio_web: '',
    imagen_principal: imagenes[0],
    imagenes,
  }
}

const restaurantes = restaurantesReales.map((r) => {
  const resto = sin(negocio(r, fotosDeRestaurante(r)), 'menu')
  return {
    ...resto,
    platos_ids: [...new Set(r.menu.map(([, , clave]) => clave).filter((clave) => platosDeEjemplo.some((p) => p.id === clave)))],
    menu: r.menu.map(([nombre, precio]) => ({ nombre, precio })),
  }
})

const alojamientos = alojamientosReales.map((a) => ({ check_in: '14:00', check_out: '11:00', ...negocio(a, fotosDeAlojamiento(a)) }))

const lotes = {
  municipios,
  destinos,
  actividades: [...actividadesDeEjemplo, ...actividadesNuevas],
  eventos: eventosReales,
  restaurantes,
  alojamientos,
}

// Revisión antes de escribir: relaciones y campos obligatorios.
const idsDestinos = new Set(destinos.map((d) => d.id))
const problemas = []
for (const d of destinos) {
  for (const campo of ['nombre', 'descripcion', 'categoria', 'id_departamento', 'imagen_principal', 'latitud', 'longitud']) if (d[campo] === undefined || d[campo] === '') problemas.push(`destino ${d.id}: falta ${campo}`)
  if (municipio(d.id_municipio).id_departamento !== d.id_departamento) problemas.push(`destino ${d.id}: municipio de otro departamento`)
}
for (const a of lotes.actividades) if (!idsDestinos.has(a.id_destino)) problemas.push(`actividad ${a.id}: destino ${a.id_destino} no existe`)
for (const e of eventosReales) if (!e.imagen || !nombreDepartamento(e.id_departamento)) problemas.push(`evento ${e.id}: imagen o departamento`)
for (const n of [...restaurantes, ...alojamientos]) if (!n.imagen_principal) problemas.push(`negocio ${n.id}: sin foto`)
for (const [nombre, lista] of Object.entries(lotes)) {
  const ids = lista.map((x) => x.id)
  if (new Set(ids).size !== ids.length) problemas.push(`${nombre}: ids repetidos`)
}
if (problemas.length > 0) {
  console.error('Hay problemas en los datos:\n' + problemas.join('\n'))
  process.exit(1)
}

for (const [nombre, lista] of Object.entries(lotes)) console.log(`${nombre}: ${lista.length}`)
console.log(`eventos de demostración a borrar: ${EVENTOS_DE_DEMOSTRACION.length}`)
if (SIMULAR) process.exit(0)

initializeApp({ credential: applicationDefault() })
const db = getFirestore()

for (const [nombre, lista] of Object.entries(lotes)) {
  for (let i = 0; i < lista.length; i += 400) {
    const lote = db.batch()
    for (const { id, ...datos } of lista.slice(i, i + 400)) lote.set(db.collection(nombre).doc(id), datos, { merge: true })
    await lote.commit()
  }
  console.log(`✓ ${nombre}`)
}

const borrado = db.batch()
for (const id of EVENTOS_DE_DEMOSTRACION) borrado.delete(db.collection('eventos').doc(id))
await borrado.commit()
console.log('✓ eventos de demostración borrados')

// Avisos en la campana de novedades.
const novedades = [
  { id: 'novedad-catalogo-tiwanaku', tipo: 'destino', titulo: 'Nuevo destino: Tiwanaku', mensaje: 'Historia · Tiwanaku, La Paz', enlace: '/destinos/tiwanaku', categoria: 'Historia' },
  { id: 'novedad-catalogo-torotoro', tipo: 'destino', titulo: 'Nuevo destino: Parque Nacional Torotoro', mensaje: 'Aventura · Torotoro, Potosí', enlace: '/destinos/parque-nacional-torotoro', categoria: 'Aventura' },
  { id: 'novedad-catalogo-carnaval', tipo: 'evento', titulo: 'Nuevo evento: Carnaval de Oruro', mensaje: 'Del 6 al 9 de febrero de 2027', enlace: '/eventos', categoria: '' },
]
for (const { id, ...datos } of novedades) await db.collection('novedades').doc(id).set({ ...datos, fecha: FieldValue.serverTimestamp() })
console.log('✓ novedades')
process.exit(0)

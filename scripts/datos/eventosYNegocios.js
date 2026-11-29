// Eventos, restaurantes y alojamientos reales para el catálogo.
//
// Eventos: festividades tradicionales con sus fechas reales de 2026-2027.
//
// Restaurantes y alojamientos: son negocios conocidos que existen, pero los
// horarios, precios y direcciones son de referencia y pueden haber cambiado.
// A propósito NO se cargan teléfonos ni redes sociales: un número inventado
// podría ser de otra persona. Se completan desde el panel de administración.
// Las fotos son referenciales (platos típicos o fotos del lugar), no del local.
import { FOTOS, FOTOS_PLATOS } from '../../src/services/fotosDeEjemplo.js'
import { FOTOS_CATALOGO } from './fotosCatalogo.js'

const foto = (clave, posicion = 0) => (FOTOS[clave] || FOTOS_CATALOGO[clave]).imagenes[posicion]

export const eventosReales = [
  {
    id: 'virgen-de-cotoca-2026', nombre: 'Fiesta de la Virgen de Cotoca',
    descripcion: 'Miles de fieles caminan de noche los 20 km entre Santa Cruz de la Sierra y Cotoca para llegar al santuario de la patrona del oriente boliviano el 8 de diciembre.',
    fecha_inicio: '2026-12-07', fecha_fin: '2026-12-08', ubicacion: 'Santuario de Cotoca, Santa Cruz', id_departamento: 'santa-cruz',
    imagen: foto('ev-cotoca'),
    cronograma: ['7 de diciembre · noche — Peregrinación a pie desde Santa Cruz de la Sierra', '8 de diciembre · madrugada — Llegada al santuario', '8 de diciembre · mañana — Misa central y procesión', '8 de diciembre · tarde — Feria de comidas típicas en Cotoca'],
    recomendaciones: 'Si caminas, usa calzado cómodo, lleva agua y ve en grupo. Cotoca es famosa por sus empanadas de arroz y su cerámica.',
  },
  {
    id: 'alasitas-2027', nombre: 'Feria de Alasitas',
    descripcion: 'La feria de las miniaturas, Patrimonio Cultural Inmaterial de la Humanidad: se compran casas, autos, billetes y títulos en miniatura para que el Ekeko los haga realidad durante el año.',
    fecha_inicio: '2027-01-24', fecha_fin: '2027-02-21', ubicacion: 'Campo Ferial Chuquiago Marka, La Paz', id_departamento: 'la-paz',
    imagen: foto('ev-alasitas'),
    cronograma: ['24 de enero · 12:00 — Bendición de las miniaturas al mediodía', '24 de enero · todo el día — Inauguración de la feria', 'Semanas siguientes — Feria abierta todos los días con comida y juegos'],
    recomendaciones: 'Compra tus miniaturas antes del mediodía del 24 de enero para hacerlas bendecir. Prueba el plato paceño y el api en los puestos. La fecha de cierre la define la Alcaldía.',
  },
  {
    id: 'carnaval-de-oruro-2027', nombre: 'Carnaval de Oruro',
    descripcion: 'Obra Maestra del Patrimonio Oral e Intangible de la Humanidad: más de 50 fraternidades de diablada, morenada, caporales y tinku bailan 4 km en honor a la Virgen del Socavón.',
    fecha_inicio: '2027-02-06', fecha_fin: '2027-02-09', ubicacion: 'Recorrido del Carnaval hasta el Santuario del Socavón, Oruro', id_departamento: 'oruro',
    imagen: foto('ev-carnaval-oruro'),
    cronograma: ['Sábado 6 · 07:00 — Gran Entrada del Carnaval (peregrinación al Socavón)', 'Domingo 7 · 08:00 — Corso de Carnaval', 'Lunes 8 — Día del Diablo y del Moreno, despedida de las fraternidades', 'Martes 9 — Martes de Ch\'alla en casas y negocios'],
    recomendaciones: 'Compra tu asiento en las graderías con anticipación y reserva alojamiento meses antes: Oruro se llena. Lleva impermeable, gorra y efectivo.',
  },
  {
    id: 'carnaval-cruceno-2027', nombre: 'Carnaval Cruceño',
    descripcion: 'Comparsas, reinas, carros alegóricos, agua y espuma: el carnaval más grande del oriente boliviano, con bailes en los carnavalódromos y en las calles.',
    fecha_inicio: '2027-02-06', fecha_fin: '2027-02-09', ubicacion: 'Santa Cruz de la Sierra', id_departamento: 'santa-cruz',
    imagen: foto('ev-carnaval-santa-cruz'),
    cronograma: ['Sábado 6 — Inicio de los festejos de las comparsas', 'Domingo 7 y lunes 8 — Bailes en los carnavalódromos', 'Martes 9 — Cierre del carnaval'],
    recomendaciones: 'Ponte ropa que se pueda mojar: el agua y la espuma son parte de la fiesta. Guarda el celular en una bolsa impermeable.',
  },
  {
    id: 'pujllay-2027', nombre: 'Pujllay de Tarabuco',
    descripcion: 'La fiesta yampara que recuerda la batalla de Jumbate de 1816: danzantes con espuelas y sombreros de cuero bailan alrededor de la pukara, un altar adornado con frutas y panes.',
    fecha_inicio: '2027-03-21', fecha_fin: '2027-03-21', ubicacion: 'Plaza principal de Tarabuco, Chuquisaca', id_departamento: 'chuquisaca',
    imagen: foto('ev-pujllay'),
    cronograma: ['09:00 — Llegada de las comunidades', '11:00 — Danza alrededor de la Gran Pukara', '14:00 — Música de pinkillos y charangos', 'Todo el día — Feria de tejidos y comida'],
    recomendaciones: 'Sal temprano desde Sucre (1 h 30 min). Pide permiso antes de fotografiar a los danzantes y lleva efectivo para los tejidos.',
  },
  {
    id: 'gran-poder-2027', nombre: 'Fiesta del Gran Poder',
    descripcion: 'La mayor fiesta de La Paz, Patrimonio Cultural Inmaterial de la Humanidad: más de 60 fraternidades de morenada, caporales, kullawada y diablada bailan en honor al Señor del Gran Poder.',
    fecha_inicio: '2027-05-22', fecha_fin: '2027-05-22', ubicacion: 'Recorrido desde la zona del Gran Poder hasta el centro, La Paz', id_departamento: 'la-paz',
    imagen: foto('ev-gran-poder'),
    cronograma: ['07:00 — Inicio de la entrada en la zona del Gran Poder', 'Mediodía — Paso de las fraternidades por la avenida Perú', 'Tarde y noche — Llegada al centro y fiesta en las calles'],
    recomendaciones: 'Las graderías se venden por tramos: elige uno con sombra. La entrada dura hasta la madrugada; cuida tus pertenencias.',
  },
  {
    id: 'ano-nuevo-andino-2027', nombre: 'Año Nuevo Andino Amazónico 5535',
    descripcion: 'En el solsticio de invierno se recibe el primer sol del nuevo año andino con las palmas abiertas, en la Puerta del Sol de Tiwanaku y otros lugares sagrados.',
    fecha_inicio: '2027-06-20', fecha_fin: '2027-06-21', ubicacion: 'Sitio arqueológico de Tiwanaku, La Paz', id_departamento: 'la-paz',
    imagen: foto('ev-ano-nuevo-andino'),
    cronograma: ['20 de junio · noche — Vigilia con fogatas y música', '21 de junio · 06:30 — Ceremonia de recepción del primer sol (Willkakuti)', '21 de junio · mañana — Ofrendas y celebración'],
    recomendaciones: 'Hace muchísimo frío antes del amanecer: lleva ropa térmica, frazada y bebida caliente. Sal de La Paz de madrugada.',
  },
  {
    id: 'virgen-de-copacabana-2027', nombre: 'Fiesta de la Virgen de Copacabana',
    descripcion: 'Peregrinos de Bolivia y Perú llegan a la basílica a orillas del Titicaca para honrar a la patrona de Bolivia, con entradas folklóricas y bendición de movilidades.',
    fecha_inicio: '2027-08-04', fecha_fin: '2027-08-06', ubicacion: 'Basílica de Copacabana, La Paz', id_departamento: 'la-paz',
    imagen: foto('ev-virgen-copacabana'),
    cronograma: ['4 de agosto — Llegada de peregrinos', '5 de agosto — Misa central y procesión de la Virgen', '6 de agosto — Entrada folklórica y fiestas patrias'],
    recomendaciones: 'Muchos peregrinos caminan desde La Paz durante días. Reserva alojamiento con tiempo y abrígate: las noches junto al lago son frías.',
  },
  {
    id: 'urkupina-2027', nombre: 'Fiesta de la Virgen de Urkupiña',
    descripcion: 'La fiesta religiosa más grande del valle cochabambino: una entrada folklórica de miles de bailarines y el peregrinaje al calvario, donde se pide prosperidad rompiendo piedras.',
    fecha_inicio: '2027-08-14', fecha_fin: '2027-08-16', ubicacion: 'Quillacollo, Cochabamba', id_departamento: 'cochabamba',
    imagen: foto('ev-urkupina'),
    cronograma: ['14 de agosto — Gran entrada folklórica', '15 de agosto — Misa central y procesión', '16 de agosto — Peregrinación al calvario de Cota'],
    recomendaciones: 'Ve en transporte público: el tráfico hacia Quillacollo se corta. Prueba el chicharrón y la chicha de la zona.',
  },
  {
    id: 'san-roque-2027', nombre: 'Fiesta Grande de San Roque',
    descripcion: 'Patrimonio Cultural Inmaterial de la Humanidad: los chunchos, con turbantes de plumas y velos de colores, acompañan a San Roque al son de la caña y la flauta.',
    fecha_inicio: '2027-08-16', fecha_fin: '2027-09-05', ubicacion: 'Iglesia de San Roque y centro de Tarija', id_departamento: 'tarija',
    imagen: foto('ev-san-roque'),
    cronograma: ['16 de agosto — Día de San Roque, inicio de la novena', 'Domingo 5 de septiembre — Procesión principal con los chunchos', 'Semana siguiente — Octava y despedida'],
    recomendaciones: 'La procesión principal es el primer domingo de septiembre. Respeta a los promesantes: muchos bailan por una promesa.',
  },
]

// Coordenadas: [latitud, longitud] aproximadas a la zona del negocio.
export const restaurantesReales = [
  { id: 'popular-cocina-boliviana', nombre: 'Popular Cocina Boliviana', id_municipio: 'la-paz-la-paz', id_region: 'la-paz-centro', coordenadas: [-16.4965, -68.1355], direccion: 'Calle Murillo, centro de La Paz', especialidad: 'Cocina boliviana contemporánea', horario: 'Lunes a sábado, almuerzo (12:00 - 15:00)', descripcion: 'Restaurante pequeño del centro que reinterpreta recetas bolivianas con productos locales en un menú de almuerzo de varios tiempos. Se llena rápido: conviene reservar.', menu: [['Menú de almuerzo (varios tiempos)', 90]], fotos: ['chairo', 'plato-paceno'] },
  { id: 'ali-pacha', nombre: 'Ali Pacha', id_municipio: 'la-paz-la-paz', id_region: 'la-paz-centro', coordenadas: [-16.4969, -68.1340], direccion: 'Calle Colón, centro de La Paz', especialidad: 'Cocina andina vegana', horario: 'Lunes a sábado, 12:00 - 15:00 y 19:00 - 22:00', descripcion: 'Cocina 100 % vegetal hecha con granos, tubérculos y frutas de todo el país, servida en menús de degustación.', menu: [['Menú de almuerzo', 80], ['Menú degustación (noche)', 250]], fotos: ['plato-paceno'] },
  { id: 'gustu', nombre: 'Gustu', id_municipio: 'la-paz-la-paz', id_region: 'la-paz-zona-sur', coordenadas: [-16.5390, -68.0790], direccion: 'Calacoto, zona Sur de La Paz', especialidad: 'Alta cocina boliviana', horario: 'Martes a sábado, noche (con reserva)', descripcion: 'Uno de los restaurantes más reconocidos de Sudamérica: menús de degustación hechos solo con productos bolivianos, de la Amazonía al altiplano.', menu: [['Menú degustación', 600], ['Maridaje con vinos y destilados bolivianos', 350]], fotos: ['trucha'] },
  { id: 'casa-de-campo-cochabamba', nombre: 'Casa de Campo', id_municipio: 'cochabamba-cercado', coordenadas: [-17.3780, -66.1560], direccion: 'Zona norte de la ciudad de Cochabamba', especialidad: 'Comida tradicional cochabambina', horario: 'Todos los días, 11:30 - 23:00', descripcion: 'Restaurante de patio amplio, clásico para probar los platos del valle en porciones generosas y en grupo.', menu: [['Pique macho', 75, 'pique-macho'], ['Silpancho', 45, 'silpancho'], ['Chicharrón', 65, 'chicharron'], ['Sopa de maní', 22, 'sopa-de-mani']] },
  { id: 'el-huerto-sucre', nombre: 'El Huerto', id_municipio: 'chuquisaca-sucre', coordenadas: [-19.0395, -65.2560], direccion: 'Calle Ladislao Cabrera, Sucre', especialidad: 'Cocina chuquisaqueña', horario: 'Todos los días, almuerzo (12:00 - 16:00)', descripcion: 'Restaurante tradicional con mesas en un jardín, famoso por sus almuerzos chuquisaqueños de fin de semana.', menu: [['Mondongo chuquisaqueño', 55, 'mondongo'], ['Sopa de maní', 22, 'sopa-de-mani'], ['Chorizos chuquisaqueños', 45]] },
  { id: 'salteneria-el-patio', nombre: 'Salteñería El Patio', id_municipio: 'chuquisaca-sucre', id_region: 'sucre-centro', coordenadas: [-19.0455, -65.2600], direccion: 'Calle San Alberto, centro de Sucre', especialidad: 'Salteñas', horario: 'Todos los días, 08:00 - 12:30 (hasta que se acaban)', descripcion: 'Una de las salteñerías más queridas de Sucre: salteñas de carne y pollo recién horneadas en un patio colonial.', menu: [['Salteña de carne', 10, 'saltena'], ['Salteña de pollo', 10, 'saltena'], ['Refresco de durazno (mocochinchi)', 6]] },
  { id: 'cafe-florin', nombre: 'Café Florín', id_municipio: 'chuquisaca-sucre', id_region: 'sucre-centro', coordenadas: [-19.0465, -65.2585], direccion: 'Calle Bolívar, centro de Sucre', especialidad: 'Comida boliviana e internacional', horario: 'Todos los días, 08:00 - 01:00', descripcion: 'Café bar en una casona del centro, punto de encuentro de viajeros: desayunos, platos bolivianos y un ambiente animado por la noche.', menu: [['Pique macho', 60, 'pique-macho'], ['Sopa de maní', 20, 'sopa-de-mani'], ['Desayuno completo', 35]] },
  { id: 'dona-eugenia-potosi', nombre: 'Doña Eugenia', id_municipio: 'potosi-potosi', coordenadas: [-19.5800, -65.7515], direccion: 'Avenida Santa Cruz, Potosí', especialidad: 'K\'alapurka y comida potosina', horario: 'Todos los días, 09:00 - 13:30', descripcion: 'El lugar clásico para probar la k\'alapurka, la sopa de maíz que llega hirviendo con una piedra volcánica. Se come a media mañana.', menu: [["K'alapurka", 30, 'kalapurka'], ['Chicharrón', 45, 'chicharron'], ['Salteña potosina', 9, 'saltena']] },
  { id: 'cafe-4060', nombre: 'Café 4060', id_municipio: 'potosi-potosi', coordenadas: [-19.5885, -65.7535], direccion: 'Calle Hoyos, centro de Potosí', especialidad: 'Café, pizzas y platos de llama', horario: 'Todos los días, 16:00 - 23:00', descripcion: 'Café restaurante cálido del centro, ideal después de la visita a las minas, con nombre en honor a la altura de la ciudad.', menu: [['Hamburguesa de llama', 50], ['Pizza', 60], ['Api con pastel', 15, 'api']] },
  { id: 'minuteman-pizza', nombre: 'Minuteman Revolutionary Pizza', id_municipio: 'potosi-uyuni', coordenadas: [-20.4635, -66.8245], direccion: 'Avenida Ferroviaria, Uyuni', especialidad: 'Pizzas y desayunos', horario: 'Todos los días, desayuno y cena', descripcion: 'Pizzería muy popular entre los viajeros que llegan o salen del tour al salar, con desayunos abundantes.', menu: [['Pizza mediana', 70], ['Pizza de llama', 85], ['Desayuno completo', 40]], fotoRespaldo: 'salar-de-uyuni' },
  { id: 'casa-del-camba', nombre: 'Casa del Camba', id_municipio: 'santa-cruz-santa-cruz', coordenadas: [-17.7670, -63.1940], direccion: 'Avenida Cristóbal de Mendoza (segundo anillo), Santa Cruz de la Sierra', especialidad: 'Comida típica cruceña', horario: 'Todos los días, 11:00 - 24:00', descripcion: 'Un clásico de la comida camba bajo techo de palma, con música en vivo y platos para compartir.', menu: [['Majadito', 50, 'majadito'], ['Keperí al horno', 85], ['Locro de gallina', 40], ['Cuñapé (unidad)', 5]] },
  { id: 'latina-cafe-samaipata', nombre: 'Latina Café', id_municipio: 'santa-cruz-samaipata', coordenadas: [-18.1795, -63.8740], direccion: 'Calle Bolívar, Samaipata', especialidad: 'Cocina internacional y de valle', horario: 'Todos los días, 18:00 - 23:00', descripcion: 'Restaurante acogedor del pueblo, con carnes, pastas y vinos de la zona, ideal después de visitar el Fuerte o el Amboró.', menu: [['Lomo con salsa de vino', 85], ['Pasta casera', 60], ['Majadito', 45, 'majadito']] },
  { id: 'taberna-gattopardo', nombre: 'Taberna Gattopardo', id_municipio: 'tarija-cercado', coordenadas: [-21.5352, -64.7293], direccion: 'Plaza Luis de Fuentes, Tarija', especialidad: 'Pizzas, carnes y vino tarijeño', horario: 'Todos los días, 08:00 - 24:00', descripcion: 'Bar restaurante frente a la plaza principal, buen lugar para probar vino y singani de los valles tarijeños.', menu: [['Saice', 40, 'saice'], ['Pizza', 65], ['Copa de vino tarijeño', 20]] },
  { id: 'nayjama-oruro', nombre: 'Nayjama', id_municipio: 'oruro-oruro', coordenadas: [-17.9700, -67.1110], direccion: 'Calle Aldana esquina Pagador, Oruro', especialidad: 'Comida orureña', horario: 'Todos los días, almuerzo (12:00 - 16:00)', descripcion: 'Restaurante tradicional de Oruro, conocido por la cabeza de cordero al horno y el charquekan servidos en porciones muy abundantes.', menu: [['Charquekan', 60, 'charquekan'], ['Cabeza de cordero (rostro asado)', 70], ['Api con pastel', 12, 'api']] },
  { id: 'julianos-rurrenabaque', nombre: "Juliano's", id_municipio: 'beni-rurrenabaque', coordenadas: [-14.4425, -67.5290], direccion: 'Calle Santa Cruz, Rurrenabaque', especialidad: 'Pescado de río y cocina internacional', horario: 'Todos los días, 18:00 - 23:00', descripcion: 'Restaurante del pueblo con pescados del río Beni y platos internacionales, muy visitado al volver de las pampas o de la selva.', menu: [['Surubí a la plancha', 75], ['Pacú frito', 70], ['Pasta del día', 55]], fotoRespaldo: 'pampas-del-yacuma' },
]

export const alojamientosReales = [
  { id: 'hotel-rosario-la-paz', nombre: 'Hotel Rosario La Paz', tipo: 'Hotel', precio_noche: 600, id_municipio: 'la-paz-la-paz', id_region: 'la-paz-centro', coordenadas: [-16.4960, -68.1405], direccion: 'Calle Illampu, cerca de la plaza San Francisco', descripcion: 'Hotel de estilo colonial en el barrio de los mercados tradicionales, a pasos de la calle Sagárnaga y la basílica de San Francisco.', servicios: ['Wifi', 'Desayuno incluido', 'Restaurante', 'Calefacción', 'Agencia de viajes'], fotos: ['basilica-de-san-francisco', 'calle-jaen'] },
  { id: 'casa-grande-hotel', nombre: 'Casa Grande Hotel', tipo: 'Hotel', precio_noche: 900, id_municipio: 'la-paz-la-paz', id_region: 'la-paz-zona-sur', coordenadas: [-16.5410, -68.0770], direccion: 'Calacoto, zona Sur de La Paz', descripcion: 'Hotel de suites en la zona Sur, más baja y templada que el centro, cerca del Valle de la Luna.', servicios: ['Wifi', 'Desayuno incluido', 'Gimnasio', 'Restaurante', 'Estacionamiento'], fotos: ['valle-de-la-luna', 'mirador-killi-killi'] },
  { id: 'atix-hotel', nombre: 'Atix Hotel', tipo: 'Hotel boutique', precio_noche: 1300, id_municipio: 'la-paz-la-paz', id_region: 'la-paz-zona-sur', coordenadas: [-16.5395, -68.0785], direccion: 'Calacoto, zona Sur de La Paz', descripcion: 'Hotel de diseño con obras de arte boliviano contemporáneo, terraza con piscina temperada y vista a las montañas.', servicios: ['Wifi', 'Desayuno incluido', 'Piscina temperada', 'Spa', 'Restaurante', 'Bar'], fotos: ['mirador-killi-killi', 'mi-teleferico'] },
  { id: 'hotel-la-cupula', nombre: 'Hotel La Cúpula', tipo: 'Hotel', precio_noche: 300, id_municipio: 'la-paz-copacabana', coordenadas: [-16.1630, -69.0920], direccion: 'Calle Michel Pérez, Copacabana', descripcion: 'Hotel de cúpulas blancas en la ladera del cerro, con jardín y vista al lago Titicaca.', servicios: ['Wifi', 'Jardín', 'Restaurante vegetariano', 'Vista al lago', 'Cocina compartida'], fotos: ['ev-virgen-copacabana', 'isla-del-sol'] },
  { id: 'hotel-rosario-del-lago', nombre: 'Hotel Rosario del Lago', tipo: 'Hotel', precio_noche: 550, id_municipio: 'la-paz-copacabana', coordenadas: [-16.1675, -69.0890], direccion: 'Cerca de la costanera, Copacabana', descripcion: 'Hotel con habitaciones frente al lago y restaurante con trucha del Titicaca, a pocas cuadras de la playa.', servicios: ['Wifi', 'Desayuno incluido', 'Restaurante', 'Vista al lago', 'Calefacción'], fotos: ['isla-del-sol', 'ev-virgen-copacabana'] },
  { id: 'hotel-esmeralda-coroico', nombre: 'Hotel Esmeralda', tipo: 'Hotel', precio_noche: 300, id_municipio: 'la-paz-coroico', coordenadas: [-16.1895, -67.7255], direccion: 'A pocas cuadras de la plaza de Coroico', descripcion: 'Hotel en la ladera con piscina y jardines, con una vista amplia de los valles de los Yungas.', servicios: ['Wifi', 'Piscina', 'Restaurante', 'Jardín', 'Vista al valle'], fotos: ['coroico'] },
  { id: 'chalalan-ecolodge', nombre: 'Chalalán Ecolodge', tipo: 'Eco lodge', precio_noche: 1100, id_municipio: 'la-paz-san-buenaventura', id_region: 'san-buenaventura-madidi', coordenadas: [-14.4300, -67.9200], direccion: 'Laguna Chalalán, dentro del Parque Nacional Madidi', descripcion: 'Albergue comunitario de la comunidad San José de Uchupiamonas, junto a una laguna en plena selva. Los paquetes incluyen transporte en bote, comidas y guías.', servicios: ['Pensión completa', 'Guías locales', 'Traslado en bote', 'Mosquiteros', 'Caminatas guiadas'], check_in: '12:00', check_out: '10:00', fotos: ['parque-nacional-madidi'] },
  { id: 'palacio-de-sal', nombre: 'Hotel Palacio de Sal', tipo: 'Hotel de sal', precio_noche: 1400, id_municipio: 'potosi-uyuni', id_region: 'uyuni-colchani', coordenadas: [-20.3550, -66.9700], direccion: 'Orilla del Salar de Uyuni, cerca de Colchani', descripcion: 'Uno de los primeros hoteles construidos con bloques de sal: paredes, muebles y esculturas de sal frente al salar.', servicios: ['Desayuno incluido', 'Calefacción', 'Restaurante', 'Spa', 'Vista al salar'], fotos: ['salar-de-uyuni'] },
  { id: 'luna-salada', nombre: 'Hotel Luna Salada', tipo: 'Hotel de sal', precio_noche: 1100, id_municipio: 'potosi-uyuni', id_region: 'uyuni-colchani', coordenadas: [-20.3700, -66.9450], direccion: 'Orilla del Salar de Uyuni, cerca de Colchani', descripcion: 'Hotel de sal sobre una colina con vista panorámica del salar, ideal para ver el atardecer y el cielo estrellado.', servicios: ['Desayuno incluido', 'Calefacción', 'Restaurante', 'Bar', 'Vista al salar'], fotos: ['salar-de-uyuni'] },
  { id: 'parador-santa-maria-la-real', nombre: 'Parador Santa María La Real', tipo: 'Hotel boutique', precio_noche: 750, id_municipio: 'chuquisaca-sucre', id_region: 'sucre-centro', coordenadas: [-19.0470, -65.2580], direccion: 'Calle Bolívar, centro histórico de Sucre', descripcion: 'Casona colonial restaurada con patios, galerías y una terraza con vista a los tejados del centro.', servicios: ['Wifi', 'Desayuno incluido', 'Terraza', 'Spa', 'Restaurante'], fotos: ['casa-de-la-libertad', 'mirador-de-la-recoleta'] },
  { id: 'hostal-de-su-merced', nombre: 'Hostal de Su Merced', tipo: 'Hotel boutique', precio_noche: 450, id_municipio: 'chuquisaca-sucre', id_region: 'sucre-centro', coordenadas: [-19.0490, -65.2575], direccion: 'Calle Azurduy, centro histórico de Sucre', descripcion: 'Hotel en una casona del siglo XVIII con patio colonial y terraza mirador sobre la ciudad blanca.', servicios: ['Wifi', 'Desayuno incluido', 'Terraza', 'Recepción 24 horas'], fotos: ['mirador-de-la-recoleta', 'casa-de-la-libertad'] },
  { id: 'gran-hotel-cochabamba', nombre: 'Gran Hotel Cochabamba', tipo: 'Hotel', precio_noche: 600, id_municipio: 'cochabamba-cercado', coordenadas: [-17.3720, -66.1530], direccion: 'Plaza Ubaldo Anze, zona La Recoleta, Cochabamba', descripcion: 'Hotel tradicional de la ciudad, con jardines y piscina, cerca de los restaurantes de la zona norte.', servicios: ['Wifi', 'Desayuno incluido', 'Piscina', 'Restaurante', 'Estacionamiento'], fotos: ['palacio-portales', 'cristo-de-la-concordia'] },
  { id: 'hotel-los-tajibos', nombre: 'Hotel Los Tajibos', tipo: 'Hotel', precio_noche: 1100, id_municipio: 'santa-cruz-santa-cruz', coordenadas: [-17.7640, -63.1960], direccion: 'Avenida San Martín, barrio Equipetrol, Santa Cruz de la Sierra', descripcion: 'Hotel con amplios jardines tropicales, piscinas y spa en el barrio de restaurantes y vida nocturna de Equipetrol.', servicios: ['Wifi', 'Desayuno incluido', 'Piscina', 'Spa', 'Gimnasio', 'Aire acondicionado'], fotos: ['catedral-de-santa-cruz', 'lomas-de-arena'] },
  { id: 'hotel-cortez', nombre: 'Hotel Cortez', tipo: 'Hotel', precio_noche: 500, id_municipio: 'santa-cruz-santa-cruz', coordenadas: [-17.7720, -63.1890], direccion: 'Avenida Cristóbal de Mendoza (segundo anillo), Santa Cruz de la Sierra', descripcion: 'Hotel clásico de la ciudad con piscina y jardín, bien ubicado entre el centro y la zona norte.', servicios: ['Wifi', 'Desayuno incluido', 'Piscina', 'Restaurante', 'Aire acondicionado'], fotos: ['catedral-de-santa-cruz'] },
  { id: 'la-vispera-samaipata', nombre: 'La Víspera', tipo: 'Posada ecológica', precio_noche: 400, id_municipio: 'santa-cruz-samaipata', coordenadas: [-18.1840, -63.8800], direccion: 'A 10 minutos a pie de la plaza de Samaipata', descripcion: 'Finca con huerta orgánica, cabañas y habitaciones rodeadas de jardines, con vista a los cerros del valle.', servicios: ['Wifi', 'Desayuno incluido', 'Huerta orgánica', 'Jardín', 'Cocina compartida'], fotos: ['fuerte-de-samaipata', 'parque-nacional-amboro'] },
  { id: 'los-parrales-tarija', nombre: 'Los Parrales Resort', tipo: 'Hotel resort', precio_noche: 900, id_municipio: 'tarija-cercado', coordenadas: [-21.5200, -64.7100], direccion: 'Zona norte de la ciudad de Tarija', descripcion: 'Resort con piscinas, spa y jardines, buena base para recorrer las bodegas del Valle de la Concepción.', servicios: ['Wifi', 'Desayuno incluido', 'Piscina', 'Spa', 'Restaurante', 'Estacionamiento'], fotos: ['ruta-del-vino-tarija', 'casa-dorada'] },
  { id: 'tomarapi-ecolodge', nombre: 'Tomarapi Ecolodge', tipo: 'Albergue comunitario', precio_noche: 600, id_municipio: 'oruro-curahuara', coordenadas: [-18.0700, -68.9300], direccion: 'Comunidad Tomarapi, Parque Nacional Sajama', descripcion: 'Albergue de la comunidad Tomarapi, de piedra y paja, al pie del nevado Sajama. Incluye comidas y guías locales para caminatas.', servicios: ['Pensión completa', 'Calefacción', 'Guías locales', 'Aguas termales cercanas'], check_in: '13:00', check_out: '10:00', fotos: ['parque-nacional-sajama'] },
]

// Foto de un plato del catálogo o, si no hay, del destino de respaldo.
export function fotosDeRestaurante({ menu, fotos = [], fotoRespaldo }) {
  const dePlatos = [...menu.map(([, , clave]) => clave), ...fotos].map((clave) => FOTOS_PLATOS[clave]?.imagen).filter(Boolean)
  const unicas = [...new Set(dePlatos)]
  return unicas.length > 0 ? unicas : FOTOS[fotoRespaldo].imagenes.slice(0, 2)
}

export function fotosDeAlojamiento({ fotos }) {
  return [...new Set(fotos.flatMap((clave) => (FOTOS[clave] || FOTOS_CATALOGO[clave]).imagenes.slice(0, 2)))]
}

// Dirección del backend
const API = 'http://localhost:3000/api'

// Lee la respuesta; si el servidor devuelve error, lanza su mensaje
async function leer(respuesta) {
  if (respuesta.status === 204) return null
  const datos = await respuesta.json()
  if (!respuesta.ok) throw new Error(datos.error)
  return datos
}

export async function obtenerEquipos() {
  return leer(await fetch(`${API}/equipos`))
}

export async function obtenerPartidos() {
  return leer(await fetch(`${API}/partidos`))
}

export async function crearPartido(partido) {
  const respuesta = await fetch(`${API}/partidos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(partido),
  })
  return leer(respuesta)
}

export async function borrarPartido(id) {
  return leer(await fetch(`${API}/partidos/${id}`, { method: 'DELETE' }))
}

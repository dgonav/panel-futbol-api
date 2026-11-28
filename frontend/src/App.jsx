import { useState, useEffect } from 'react'
import { obtenerEquipos, obtenerPartidos, crearPartido, borrarPartido } from './api'
import ListaEquipos from './components/ListaEquipos'
import FormularioPartido from './components/FormularioPartido'
import Historial from './components/Historial'
import TablaPosiciones from './components/TablaPosiciones'

function App() {
  // Los datos ahora vienen del backend
  const [equipos, setEquipos] = useState([])
  const [partidos, setPartidos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [errorServidor, setErrorServidor] = useState('')

  // Al abrir la página se piden los equipos y los partidos a la API
  useEffect(() => {
    async function cargarDatos() {
      try {
        setEquipos(await obtenerEquipos())
        setPartidos(await obtenerPartidos())
      } catch {
        setErrorServidor('No se pudo conectar con el servidor. Verifica que el backend esté encendido.')
      }
      setCargando(false)
    }
    cargarDatos()
  }, [])

  // Envía el partido a la API y lo agrega con el id que devuelve el servidor
  // (lista es el valor más reciente del estado)
  const agregarPartido = async (partido) => {
    const nuevo = await crearPartido(partido)
    setPartidos((lista) => [...lista, nuevo])
  }

  // Elimina el partido en la API y luego en la pantalla
  const eliminarPartido = async (id) => {
    try {
      await borrarPartido(id)
      setPartidos((lista) => lista.filter((p) => p.id !== id))
    } catch (e) {
      setErrorServidor(e.message)
    }
  }

  if (cargando) return <p className="app">Cargando datos...</p>
  if (errorServidor) return <p className="app error">{errorServidor}</p>

  return (
    <div className="app">
      <h1>⚽ Panel de Resultados del Torneo</h1>

      <ListaEquipos equipos={equipos} />

      <div className="columnas">
        <FormularioPartido equipos={equipos} agregarPartido={agregarPartido} />
        <TablaPosiciones equipos={equipos} partidos={partidos} />
      </div>

      <Historial equipos={equipos} partidos={partidos} eliminarPartido={eliminarPartido} />
    </div>
  )
}

export default App

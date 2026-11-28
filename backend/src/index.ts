import express from "express";
import cors from "cors";
import { equipos, partidos, contador, type Partido } from "./datos.js";

const app = express();
app.use(cors()); // permite que el frontend (otro puerto) use la API
app.use(express.json());

// Un marcador válido es un número entero no negativo
function esMarcadorValido(valor: unknown) {
  return Number.isInteger(valor) && Number(valor) >= 0;
}

// GET /api/equipos -> Listar equipos
app.get("/api/equipos", (_req, res) => {
  res.json(equipos);
});

// GET /api/partidos -> Listar partidos (opcional: ?equipoId=1)
app.get("/api/partidos", (req, res) => {
  const equipoId = Number(req.query.equipoId);
  const lista = equipoId
    ? partidos.filter((p) => p.localId === equipoId || p.visitanteId === equipoId)
    : partidos;
  res.json(lista);
});

// POST /api/partidos -> Registrar partido
app.post("/api/partidos", (req, res) => {
  const { localId, visitanteId, golesLocal, golesVisitante } = req.body ?? {};

  if (!equipos.some((e) => e.id === localId) || !equipos.some((e) => e.id === visitanteId)) {
    return res.status(400).json({ error: "Debes seleccionar el equipo local y el visitante." });
  }
  if (localId === visitanteId) {
    return res.status(400).json({ error: "El equipo local y el visitante no pueden ser el mismo." });
  }
  if (!esMarcadorValido(golesLocal) || !esMarcadorValido(golesVisitante)) {
    return res.status(400).json({ error: "Los marcadores deben ser números enteros no negativos." });
  }

  const nuevo: Partido = { id: contador.partido++, localId, visitanteId, golesLocal, golesVisitante };
  partidos.push(nuevo);
  res.status(201).json(nuevo);
});

// DELETE /api/partidos/:id -> Eliminar partido
app.delete("/api/partidos/:id", (req, res) => {
  const indice = partidos.findIndex((p) => p.id === Number(req.params.id));
  if (indice === -1) return res.status(404).json({ error: "Partido no encontrado" });

  partidos.splice(indice, 1);
  res.status(204).send();
});

const port = process.env.PORT ?? 3000;
app.listen(port, () => console.log(`API del panel de fútbol en http://localhost:${port}/api`));

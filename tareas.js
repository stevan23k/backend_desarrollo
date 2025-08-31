import express, { json } from "express";
const app = express();

app.use(json());

const Tareas = [
  {
    id: 1,
    nombre: "aprender ingles",
    descripcion: "aprender ingles los fines de semana",
  },
];

const port = 3000;

app.get("/tasks", (req, res) => {
  res.json(Tareas);
});

app.post("/tasks", (req, res) => {
  const { id, nombre, descripcion } = req.body;

  Tareas.push({ id, nombre, descripcion });

  res.json({ mensaje: "tarea creada con exito", nombre });
});

app.put("/tasks/:id", (req, res) => {
  const { id } = req.params;
  const { nombre, descripcion } = req.body;
  const tareaIndex = Tareas.findIndex((tarea) => tarea.id == id);
  if (tareaIndex !== -1) {
    Tareas[tareaIndex] = { id, nombre, descripcion };
    res.json({ message: "tarea actualizada", tarea: Tareas[tareaIndex] });
  } else {
    res.status(404).json({ message: "tarea no encontrada" });
  }
});

app.get("/", (req, res) => {
  res.json({
    endpoints: {
      "obtener tareas": "/tasks",
      "crear tareas": "/tasks",
      "actualizar tareas": "/tasks/:id",
    },
  });
});

app.listen(port, () => {
  console.log(`corriendo servidor en el puerto http://localhost:${port}`);
});


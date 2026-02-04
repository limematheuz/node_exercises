import express from "express";
import cors from "cors";
import jobs from "./jobs.json" with { type: "json" };
import { DEFAULTS } from "./config.js";

const PORT = process.env.PORT ?? DEFAULTS.PORT;
const app = express();

const ACCEPTED_ORIGINS = ["http://localhost:3000", "http://localhost:5173"];

app.use(
  cors({
    origin: (origin, callback) => {
      if (ACCEPTED_ORIGINS.includes(origin)) {
        callback(null, true);
      }
      return callback(new Error("Origin no permitido"));
    },
  }),
);

app.use(express.json());

app.use((request, response, next) => {
  const timeString = new Date().toLocaleTimeString();
  console.log(`[${timeString}] ${request.method} ${request.url}`);
  next();
});

app.get("/", (request, response) => {
  response.send("<h1>Hello World</h1>");
});

app.get("/health", (request, response) => {
  return response.json({
    status: "OK",
    uptime: process.uptime(),
  });
});

app.get("/jobs", (req, res) => {
  const {
    text,
    title,
    level,
    limit = DEFAULTS.LIMIT_PAGINATION,
    technology,
    offset = DEFAULTS.LIMIT_OFFSET,
  } = req.query;

  let filteredJobs = jobs;

  if (text) {
    const searchTerm = text.toLowerCase();
    filteredJobs = filteredJobs.filter(
      (job) =>
        job.titulo.toLowerCase().includes(searchTerm) ||
        job.descripcion.toLowerCase().includes(searchTerm),
    );
  }

  if (title) {
    const searchTerm = title.toLowerCase();
    filteredJobs = filteredJobs.filter(
      (job) =>
        job.titulo.toLowerCase().includes(searchTerm) ||
        job.descripcion.toLowerCase().includes(searchTerm),
    );
  }

  if (technology) {
    const searchTerm = technology.toLowerCase();
    filteredJobs = filteredJobs.filter((job) =>
      job.technology.includes(searchTerm),
    );
  }

  const limitNumber = Number(limit);
  const offsetNumber = Number(offset);

  const paginatedJobs = filteredJobs.slice(
    offsetNumber,
    offsetNumber + limitNumber,
  );

  return res.json(paginatedJobs);
});

app.get("/jobs/:id", (req, res) => {
  const { id } = req.params;

  const job = jobs.find((job) => job.id === id);

  if (!job) {
    return res.status(404).json({ message: "Job not found" });
  }
  return res.json(job);
});

app.post("/jobs", (req, res) => {
  const { titulo, empresa, ubicacion, data } = req.body;

  const newJob = {
    id: crypto.randomUUID(),
    titulo,
    empresa,
    ubicacion,
    data,
  };

  jobs.push(newJob);

  return res.status(201).json(newJob);
});

app.put("/jobs/:id", (req, res) => {
  const { id } = req.body;
  return res.send(`Actualizar el trabajo con id ${id}`);
});

app.delete("/jobs/:id", (req, res) => {
  const { id } = req.params;
  return res.send(`Eliminar el trabajo con id ${id}`);
});

app.listen(PORT, () => {
  console.log(`Servidor levantado en el puerto http://localhost:${PORT}`);
});

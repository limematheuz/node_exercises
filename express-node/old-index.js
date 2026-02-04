import express from "express";
import jobs from "./jobs.json" with { type: "json" };
import { DEFAULTS } from "./config.js";

const PORT = process.env.PORT ?? DEFAULTS.PORT;
const app = express();

//Opcional => /acd o /abcd

app.get("/a{b}cd", (req, res) => {
  return res.send("abcd o acd");
});

//Comodin
app.get("/ab*cd", (req, res) => {
  return res.send("ab*cd");
});

//Rutas mas largas que no sabes como terminan
app.get("/file/*filename", (req, res) => {
  return res.send("file/*");
});

//Rutas con Regex
app.get(/.*fly$/, (req, res) => {
  return res.send("Terminadas en fly");
});
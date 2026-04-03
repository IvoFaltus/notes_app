import express from "express";
import { loadConfig } from "./config";

const config = loadConfig();

const app = express();

app.get("/", (_req, res) => {
  res.status(200).json({ status: "oka" });
});

app.listen(config.port, config.host, () => {
  console.log(`Server running at http://${config.host}:${config.port}`);
});

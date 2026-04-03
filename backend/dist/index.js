"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const config_1 = require("./config");
const config = (0, config_1.loadConfig)();
const app = (0, express_1.default)();
app.get("/", (_req, res) => {
    res.status(200).json({ status: "ok" });
});
app.listen(config.port, config.host, () => {
    console.log(`Server running at http://${config.host}:${config.port}`);
});

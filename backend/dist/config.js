"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadConfig = loadConfig;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
function loadConfig() {
    const configPath = path_1.default.resolve(__dirname, "..", "config.json");
    const raw = fs_1.default.readFileSync(configPath, "utf-8");
    const parsed = JSON.parse(raw);
    if (!parsed.host || typeof parsed.host !== "string") {
        throw new Error("config.json must include a string 'host'");
    }
    if (typeof parsed.port !== "number" || Number.isNaN(parsed.port)) {
        throw new Error("config.json must include a numeric 'port'");
    }
    return {
        host: parsed.host,
        port: parsed.port,
    };
}

import fs from "fs";
import os from "os";
import path from "path";

const DIR = path.join(os.homedir(), ".phantom-cli");
const FILE = path.join(DIR, "session.json");

export function saveSession(data: any) {
    if (!fs.existsSync(DIR)) fs.mkdirSync(DIR);
    fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

export function loadSession() {
    if (!fs.existsSync(FILE)) throw new Error("Not connected");
    return JSON.parse(fs.readFileSync(FILE, "utf-8"));
}
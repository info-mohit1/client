import app from "../server/src/app.js";
import { initDb } from "../server/src/lib/db.js";

let ready = false;

export default async function handler(req: any, res: any) {
  if (!ready) {
    await initDb();
    ready = true;
  }
  return app(req, res);
}

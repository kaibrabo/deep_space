import express, { type Express, type Request, type Response } from "express";
import path from "path";

const app: Express = express();
const port = 3000;

app.use(express.static(path.join(import.meta.dirname, "../client")));

app.listen(port, () => console.log(`Server started on: ${ port }`));
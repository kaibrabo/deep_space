import express, { type Express, type Request, type Response } from "express";

const app: Express = express();
const port = 3000;

app.get("/", (req: Request, res: Response) => {
	console.debug(req.method, "/", "hello world");
	res.send("Hello World");
});

app.listen(port, () => console.log("Server started on: " + port));
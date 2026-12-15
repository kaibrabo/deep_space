import express from "express";

const app = express();
const port = 3000;

app.get("/", (req, res) => {
	console.debug(req.method, "/", "hello world");
	res.send("Hello World");
});

app.listen(port, () => console.log("Server started on: " + port));
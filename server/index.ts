import express, { type Express, type Request, type Response } from "express";
import path from 'node:path';
import multer from "multer";

const app: Express = express();
const port = 3000;
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(import.meta.dirname,'../database/storage')),
  filename: (req, file, cb) => cb(null, file.originalname),
});

const upload = multer({ storage: storage });

app.use(express.static(path.join(import.meta.dirname, "../client")));

app.post("/upload", upload.array("files"), (req: Request, res: Response) => {
	console.log("/upload", req.files);
	
	res.send("Hello World"); 
});

app.listen(port, () => console.log(`Server started on: ${ port }`));	 